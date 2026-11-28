import postgres from "postgres";

let pool: ReturnType<typeof postgres> | undefined;

export function bookingDatabase() {
  const url = process.env.POSTGRES_URL || process.env.POSTGRES_DATABASE_URL;
  if (!url) throw new Error("BOOKING_STORAGE_UNAVAILABLE");
  pool ??= postgres(url, { max: 2, prepare: false, idle_timeout: 15, connect_timeout: 6 });
  return pool;
}

type TimeGuard = {
  available(date: string, time: string, duration: number): Promise<boolean>;
  remember(date: string, time: string, duration: number): Promise<void>;
};

// Keep a short record of writes, including uncertain responses, until Google's
// free/busy feed has caught up. No calendar entries or client data live here.
let guardTable: Promise<void> | undefined;
export async function withBookingLock<T>(work: (guard: TimeGuard) => Promise<T>): Promise<T> {
  const db = bookingDatabase();
  guardTable ??= db
    .begin(async (tx) => {
      await tx`SELECT pg_advisory_xact_lock(194647484, 3)`;
      await tx`CREATE TABLE IF NOT EXISTS cf_calendar_recent_writes (starts timestamp NOT NULL, ends timestamp NOT NULL, added timestamptz NOT NULL DEFAULT now())`;
    })
    .then(() => {})
    .catch((error) => {
      guardTable = undefined;
      throw error;
    });
  await guardTable;
  const result = await db.begin(async (tx) => {
    await tx`SET LOCAL lock_timeout = '9s'`;
    await tx`SELECT pg_advisory_xact_lock(194647484, 1)`;
    await tx`DELETE FROM cf_calendar_recent_writes WHERE added < now() - interval '5 minutes'`;
    const guard: TimeGuard = {
      async available(date, time, duration) {
        const start = date + "T" + time;
        const overlaps = await tx`SELECT 1 FROM cf_calendar_recent_writes
          WHERE starts < ${start}::timestamp + (${duration + 20}::int * interval '1 minute')
            AND ends > ${start}::timestamp - interval '20 minutes' LIMIT 1`;
        return !overlaps.length;
      },
      async remember(date, time, duration) {
        const start = date + "T" + time;
        await tx`INSERT INTO cf_calendar_recent_writes (starts, ends)
          VALUES (${start}::timestamp, ${start}::timestamp + (${duration}::int * interval '1 minute'))`;
      },
    };
    return { value: await work(guard) };
  });
  return result.value;
}
