import { z } from "zod";
// ─── Schéma de validation ────────────────────────────────────────────────────

export const BookingInputSchema = z.object({
  items: z.array(z.object({
    service_id: z.string(),
    service_name: z.string(),
    formule_id: z.string(),
    formule_name: z.string(),
    formule_price: z.number(),
    additional_chairs: z.number().int().min(0).max(100).optional(),
    options: z.array(z.object({ name: z.string(), price: z.number() })),
  })),
  total_price: z.number(),
  duration_min: z.number(),
  booking_date: z.string(), // "2026-09-15"
  booking_time: z.string(), // "10:00"
  client_name: z.string(),
  client_phone: z.string(),
  client_email: z.string().email(),
  client_street: z.string(),
  client_zip: z.string(),
  client_city: z.string(),
  auto_access: z.object({ electricity: z.boolean() }).optional(),
  cancel_token: z.string().min(1).max(3000), // token base64 déjà généré côté client
  gcal_event_id: z.string().regex(/^[a-v0-9]{5,1024}$/),
  analytics_test: z.boolean().optional(),
}).refine(
  data => !data.items.some(item => item.service_id === "auto" || item.formule_id === "cuir-auto") ||
    data.auto_access?.electricity === true,
  { path: ["auto_access", "electricity"], message: "Une prise électrique à moins de 60 m du véhicule est indispensable." },
);

export type BookingInput = z.infer<typeof BookingInputSchema>;

export type BookingResult = {
  success: boolean;
  gcal_event_id: string | null;
  cancel_token: string;
  error?: string;
  emailSent?: boolean;
};
