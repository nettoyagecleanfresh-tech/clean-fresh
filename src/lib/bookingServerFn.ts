import { createServerFn } from "@tanstack/react-start";
import { BookingInputSchema, type BookingInput } from "./bookingInput";
export { BookingInputSchema } from "./bookingInput";
export type { BookingInput, BookingResult } from "./bookingInput";

export const createBookingServerFn = createServerFn({ method: "POST" })
  .validator((data: BookingInput) => BookingInputSchema.parse(data))
  .handler(async ({ data }) => {
    const { createBooking } = await import("./createBooking.server");
    return createBooking(data);
  });
