import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { bookingDatabase } from "./bookingLock.server";
import {
  brandedEmail,
  calendarRequest,
  escapeHtml,
  eventClient,
  type ServiceEvent,
} from "./calendarLifecycle";
import { getGCalAccessToken, parisLocalToUtc, signManagementToken } from "./gcal-server";
import { sendMailRaw } from "./mailer";
import { quoteSchema } from "./quoteSchema";
import { journalConversion } from "./metricJournal";

export const quoteServices = {
  logement: "Nettoyage appartement / maison",
  bail: "Nettoyage fin de bail",
  chantier: "Nettoyage fin de chantier",
  diogene: "Tri, débarras et nettoyage Diogène",
  extreme: "Nettoyage de logement insalubre",
  vitres: "Nettoyage de vitres",
  terrasse: "Nettoyage terrasse",
  tapis_pro: "Lot de tapis ou format hors catalogue sur devis",
} as const;
const owner = () => process.env.VITE_OWNER_EMAIL ?? "nettoyagecleanfresh@gmail.com";
const hash = (s: string) => createHash("sha256").update(s).digest("hex");
const mail = z
  .string()
  .trim()
  .email()
  .max(255)
  .transform((s) => s.toLowerCase());
export async function voiceQuote(raw: unknown) {
  const q = quoteSchema
    .extend({
      accord: z.literal(true),
      email: mail,
      prenom: z.string().trim().min(1).max(70),
      service: z.enum([
        "logement",
        "bail",
        "chantier",
        "diogene",
        "extreme",
        "vitres",
        "terrasse",
        "tapis_pro",
      ]),
    })
    .parse(raw);
  if (
    !["vitres", "tapis_pro"].includes(q.service) &&
    !/^\d[\d .,\u202f\u00a0]*(?:m²|m2)?$/i.test(q.surface)
  ) {
    return { statut: "PRECISER_SURFACE_M2" };
  }
  const name = q.prenom + " " + q.nom;
  const id = hash(JSON.stringify(q));
  const details = Object.entries({
    Prestation: quoteServices[q.service],
    Client: name,
    "Adresse du chantier": q.adresse,
    "Surface ou quantité": q.surface,
    "État actuel": q.etat,
    "E-mail": q.email,
    Téléphone: q.telephone,
    "Date souhaitée": q.dateSouhaitee,
    Accès: q.acces,
    Précisions: q.message,
  })
    .filter(([, v]) => v)
    .map(([k, v]) => `<p><b>${k}</b><br>${escapeHtml(v)}</p>`)
    .join("");
  const team = await sendMailRaw({
    to: owner(),
    subject: "Demande de devis téléphonique — " + quoteServices[q.service],
    html: brandedEmail("Demande reçue par Benjamin", details),
    idempotencyKey: "voix-devis-pro-" + id,
  });
  if (!team.success) return { statut: "TRANSMISSION_NON_VERIFIEE" };
  await journalConversion("quote_submitted", id);
  const ack = await sendMailRaw({
    to: q.email,
    subject: "Clean&Fresh Toulouse — votre demande de devis",
    html: brandedEmail(
      "Votre demande de devis",
      `<p>Bonjour ${escapeHtml(name)},</p><p>Nous avons bien reçu votre demande concernant la prestation « ${escapeHtml(quoteServices[q.service])} » à ${escapeHtml(q.adresse)}. L’équipe reviendra vers vous pour le devis.</p><p>Si vous le souhaitez, répondez à ce mail avec une vue d’ensemble et une ou deux photos des zones à nettoyer. Évitez les visages et les documents personnels.</p>`,
    ),
    idempotencyKey: "voix-devis-client-" + id,
  });
  return { statut: "DEVIS_TRANSMIS", accuse_client: ack.success ? "ENVOYE" : "NON_VERIFIE" };
}

type BookingEvent = ServiceEvent & {
  etag?: string;
  recurringEventId?: string;
  creator?: { email?: string };
};
const startInput = z.object({
  email: mail,
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  heure: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
});
const finalInput = z.object({
  reference: z.string().regex(/^[a-f0-9]{24}$/),
  code: z.string().regex(/^\d{6}$/),
  accord: z.literal(true),
});
let table: Promise<void> | undefined;
async function database() {
  const db = bookingDatabase();
  table ??= db
    .begin(async (tx) => {
      await tx`SELECT pg_advisory_xact_lock(194647484,4)`;
      await tx`CREATE TABLE IF NOT EXISTS cf_voice_cancel (ref text PRIMARY KEY, mailbox text NOT NULL, event_id text NOT NULL, start_at text NOT NULL, code_hash text NOT NULL, attempts integer NOT NULL DEFAULT 0, state text NOT NULL DEFAULT 'ready', recipient text, notified boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now())`;
    })
    .then(() => {})
    .catch((e) => {
      table = undefined;
      throw e;
    });
  await table;
  return db;
}
function managed(event: BookingEvent, emailHash: string, start: string) {
  const c = eventClient(event);
  return (
    event.status !== "cancelled" &&
    !event.recurringEventId &&
    !!event.id &&
    !!event.etag &&
    hash(c.email) === emailHash &&
    Date.parse(event.start?.dateTime ?? "") === Date.parse(start) &&
    /https:\/\/(?:www\.)?cleanetfresh\.fr\/annuler\?token=[^"\s<>]+/.test(event.description ?? "")
  );
}
// The management link must belong to this event. A forwarded invite or copied
// description cannot make a private appointment cancellable by phone.
async function ownedBooking(event: BookingEvent) {
  const match = /https:\/\/(?:www\.)?cleanetfresh\.fr\/annuler\?token=([^"\s<>]+)/.exec(
    event.description ?? "",
  );
  if (!match?.[1]) return false;
  try {
    const token = decodeURIComponent(match[1]);
    const payload = token.split(".")[0]!;
    if (JSON.parse(Buffer.from(payload, "base64").toString("utf8")).i !== event.id) return false;
    if (token.includes(".")) return (await signManagementToken(payload)) === token;
    return !!event.creator?.email && event.creator.email === process.env.GCAL_SERVICE_ACCOUNT_EMAIL;
  } catch {
    return false;
  }
}
const codeHash = async (ref: string, code: string) =>
  hash(await signManagementToken("voice-cancel:" + ref + ":" + code));
export async function startVoiceCancel(raw: unknown) {
  const { email, date, heure } = startInput.parse(raw);
  const [y, m, d] = date.split("-").map(Number),
    [h, i] = heure.split(":").map(Number);
  const start = parisLocalToUtc(y!, m!, d!, h!, i!);
  const parisDay = start.toLocaleDateString("en-CA", { timeZone: "Europe/Paris" });
  if (parisDay !== date || start.getTime() <= Date.now()) return { statut: "PRECISER_RDV_FUTUR" };
  const mailbox = hash(email),
    db = await database();
  const fallback = () => ({
    statut: "VERIFIER_MAIL_SI_CORRESPONDANCE",
    reference: randomBytes(12).toString("hex"),
  });
  const query = new URLSearchParams({
    timeMin: start.toISOString(),
    timeMax: new Date(+start + 60000).toISOString(),
    singleEvents: "true",
    maxResults: "250",
    fields: "nextPageToken,items(id,etag,status,recurringEventId,start,description,creator)",
  });
  const result = await calendarRequest("?" + query);
  const candidates = (result.items as BookingEvent[]).filter((e) =>
    managed(e, mailbox, start.toISOString()),
  );
  if (result.nextPageToken || candidates.length !== 1 || !(await ownedBooking(candidates[0]!)))
    return fallback();
  const event = candidates[0]!;
  return db.begin(async (tx) => {
    await tx`SELECT pg_advisory_xact_lock(hashtext(${mailbox}))`;
    await tx`DELETE FROM cf_voice_cancel WHERE created_at < now()-interval '1 day'`;
    const existing =
      await tx`SELECT ref FROM cf_voice_cancel WHERE mailbox=${mailbox} AND event_id=${event.id!} AND start_at=${start.toISOString()} AND state='ready' AND created_at>now()-interval '10 minutes' ORDER BY created_at DESC LIMIT 1`;
    if (existing[0])
      return { statut: "VERIFIER_MAIL_SI_CORRESPONDANCE", reference: existing[0].ref };
    const recent =
      await tx`SELECT count(*)::int AS n FROM cf_voice_cancel WHERE mailbox=${mailbox} AND created_at>now()-interval '1 hour'`;
    if (recent[0]!.n >= 3) return fallback();
    const ref = randomBytes(12).toString("hex"),
      code = String(randomInt(1000000)).padStart(6, "0");
    await tx`INSERT INTO cf_voice_cancel(ref,mailbox,event_id,start_at,code_hash) VALUES(${ref},${mailbox},${event.id!},${start.toISOString()},${await codeHash(ref, code)})`;
    const sent = await sendMailRaw({
      to: eventClient(event).email,
      subject: "Votre code pour annuler le rendez-vous Clean&Fresh",
      html: brandedEmail(
        "Confirmer votre demande d’annulation",
        `<p>Vous avez demandé l’annulation de votre rendez-vous du ${date.split("-").reverse().join("/")} à ${heure}. Si vous êtes à l’origine de cette demande, indiquez ce code à Benjamin pendant votre appel.</p><p style="font-size:26px"><b>${code}</b></p><p>Ce code est valable dix minutes. Le rendez-vous reste prévu tant que vous n’avez pas confirmé l’annulation. Si vous n’avez rien demandé, ignorez ce message.</p>`,
      ),
      idempotencyKey: "voix-code-" + ref,
    });
    if (!sent.success) throw Error("CODE_NON_ENVOYE");
    return { statut: "VERIFIER_MAIL_SI_CORRESPONDANCE", reference: ref };
  });
}
async function eventRequest(id: string, method: "GET" | "DELETE", etag?: string) {
  const cal = process.env.GCAL_CALENDAR_ID,
    token = await getGCalAccessToken();
  if (!cal || !token) throw Error("CALENDAR_UNAVAILABLE");
  return fetch(
    "https://www.googleapis.com/calendar/v3/calendars/" +
      encodeURIComponent(cal) +
      "/events/" +
      encodeURIComponent(id) +
      (method === "DELETE" ? "?sendUpdates=all" : ""),
    {
      method,
      headers: { Authorization: "Bearer " + token, ...(etag ? { "If-Match": etag } : {}) },
    },
  );
}
export async function finishVoiceCancel(raw: unknown) {
  const { reference, code } = finalInput.parse(raw),
    db = await database();
  const supplied = await codeHash(reference, code);
  // Commit verification and intent before contacting Calendar so a lost DELETE response is recoverable.
  const ticket = await db.begin(async (tx) => {
    const rows =
      await tx`SELECT * FROM cf_voice_cancel WHERE ref=${reference} AND created_at>now()-interval '10 minutes' FOR UPDATE`;
    const row = rows[0];
    if (!row || row.attempts >= 5) return null;
    if (!timingSafeEqual(Buffer.from(row.code_hash), Buffer.from(supplied))) {
      await tx`UPDATE cf_voice_cancel SET attempts=attempts+1 WHERE ref=${reference}`;
      return null;
    }
    if (row.state === "ready") {
      const read = await eventRequest(row.event_id, "GET");
      if (!read.ok) return { invalid: true };
      const event: BookingEvent = await read.json();
      if (
        !(await ownedBooking(event)) ||
        !managed(event, row.mailbox, row.start_at) ||
        Date.parse(row.start_at) <= Date.now()
      )
        return { invalid: true };
      await tx`UPDATE cf_voice_cancel SET state='authorized', recipient=${eventClient(event).email} WHERE ref=${reference}`;
    }
    return { invalid: false };
  });
  if (!ticket) return { statut: "CODE_INVALIDE_OU_EXPIRE" };
  if (ticket.invalid) return { statut: "RENDEZ_VOUS_A_REVERIFIER" };
  const outcome = await db.begin(async (tx) => {
    const [row] = await tx`SELECT * FROM cf_voice_cancel WHERE ref=${reference} FOR UPDATE`;
    if (!row?.recipient || !["authorized", "done"].includes(row.state))
      return { statut: "RENDEZ_VOUS_A_REVERIFIER" };
    if (row.state !== "done") {
      const read = await eventRequest(row.event_id, "GET");
      if (read.ok) {
        const event: BookingEvent = await read.json();
        if (event.status !== "cancelled") {
          if (
            Date.parse(row.start_at) <= Date.now() ||
            !managed(event, row.mailbox, row.start_at) ||
            !(await ownedBooking(event))
          )
            return { statut: "RENDEZ_VOUS_A_REVERIFIER" };
          const del = await eventRequest(row.event_id, "DELETE", event.etag);
          if (!del.ok && del.status !== 404 && del.status !== 410)
            return { statut: "ANNULATION_NON_VERIFIEE" };
        }
      } else if (read.status !== 404 && read.status !== 410) throw Error("CALENDAR_UNAVAILABLE");
      await tx`UPDATE cf_voice_cancel SET state='done' WHERE ref=${reference}`;
    }
    return {
      statut: "ANNULE",
      client: row.recipient as string,
      id: row.event_id as string,
      start: row.start_at as string,
      notified: row.notified as boolean,
    };
  });
  if (!outcome.client) return { statut: outcome.statut };
  if (outcome.notified) return { statut: "ANNULE", emails: "ENVOYES" };
  await journalConversion("booking_cancelled", outcome.id);
  const when = new Date(outcome.start).toLocaleString("fr-FR", {
    timeZone: "Europe/Paris",
    dateStyle: "long",
    timeStyle: "short",
  });
  const subject = "Annulation de votre rendez-vous Clean&Fresh",
    html = brandedEmail(
      "Rendez-vous annulé",
      `<p>Le rendez-vous du ${escapeHtml(when)} a été annulé à votre demande.</p>`,
    );
  const results = await Promise.all([
    sendMailRaw({
      to: outcome.client,
      subject,
      html,
      idempotencyKey: "voix-annul-client-" + reference,
    }),
    sendMailRaw({
      to: owner(),
      subject: "Annulation confirmée — " + when,
      html: brandedEmail(
        "Annulation par téléphone",
        `<p>${escapeHtml(when)} · ${escapeHtml(outcome.client)}</p>`,
      ),
      idempotencyKey: "voix-annul-pro-" + reference,
    }),
  ]);
  const notified = results.every((r) => r.success);
  if (notified) await db`UPDATE cf_voice_cancel SET notified=true WHERE ref=${reference}`;
  return { statut: "ANNULE", emails: notified ? "ENVOYES" : "NON_VERIFIES" };
}
