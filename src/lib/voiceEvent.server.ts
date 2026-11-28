import { getGCalAccessToken } from "./gcal-server";
import type { BookingResult } from "./bookingInput";

// A repeated phone confirmation may have lost the HTTP response after insertion.
export async function findVoiceBooking(
  id: string,
  fingerprint: string,
): Promise<BookingResult | null> {
  const calendar = process.env.GCAL_CALENDAR_ID;
  const token = await getGCalAccessToken();
  if (!calendar || !token) throw new Error("CALENDAR_UNAVAILABLE");
  const response = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendar)}/events/${id}`,
    { headers: { Authorization: `Bearer ${token}` } },
  );
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("CALENDAR_UNAVAILABLE");
  const event = await response.json();
  const props = event.extendedProperties?.private;
  if (event.status === "cancelled" || props?.cfVoiceFingerprint !== fingerprint)
    throw new Error("BOOKING_REVIEW_REQUIRED");
  return {
    success: true,
    gcal_event_id: id,
    cancel_token: "",
    emailSent: props.cfConfirmationPending === "false",
  };
}
