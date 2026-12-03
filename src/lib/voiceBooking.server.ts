import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { SERVICES, withAdditionalChairs } from "../data/bookingCatalogue";
import { bookingItems, bookingTotals } from "./assistantBooking";
import { checkSlotAvailable, parisLocalToUtc } from "./gcal-server";
import { bookingDatabase, withBookingLock } from "./bookingLock.server";
import { createBooking } from "./createBooking.server";

import {
  voiceQuote,
  startVoiceCancel,
  finishVoiceCancel,
  quoteServices,
} from "./voiceRequests.server";

import { SERVICES as servicePages, COMPANY, COMMUNES, DISPLACEMENT_RULES } from "../data/site";
const pagePaths = {
  canape: "nettoyage-canape-toulouse",
  tapis: "nettoyage-tapis-toulouse",
  matelas: "nettoyage-matelas-toulouse",
  auto: "nettoyage-auto-a-domicile-toulouse",
  cuir: "nettoyage-cuir-toulouse",
  moquette: "nettoyage-moquette-toulouse",
  logement: "nettoyage-dappartement-ou-maison",
  bail: "nettoyage-fin-de-bail-toulouse",
  chantier: "nettoyage-de-fin-de-chantier-toulouse",
  diogene: "nettoyage-diogene-toulouse",
  extreme: "nettoyage-extreme-toulouse",
  vitres: "nettoyage-de-vitres-toulouse",
  terrasse: "nettoyage-terrasse-toulouse",
};
function information(raw: unknown) {
  const { service } = z.object({ service: z.string().optional() }).parse(raw);
  if (!service)
    return {
      entreprise: COMPANY,
      communes: COMMUNES,
      deplacement: DISPLACEMENT_RULES,
      prestations: Object.keys(pagePaths),
    };
  if (!Object.hasOwn(pagePaths, service))
    return { statut: "PRECISER_SERVICE", prestations: Object.keys(pagePaths) };
  const path = pagePaths[service as keyof typeof pagePaths];
  const p = servicePages.find((p) => p.slug === "/" + path)!;
  return {
    intitule: p.navLabel,
    url: "https://cleanetfresh.fr" + p.slug,
    description: p.short,
    traitement: p.treated,
    methode: p.method,
    questions: p.faq,
    mode: SERVICES.some((s) => s.id === service) ? "catalogue" : "devis",
  };
}
const item = z
  .object({
    formule: z.string().max(80),
    options: z.array(z.string().max(60)).max(12).default([]),
    quantite: z.number().int().min(1).max(12).default(1),
    chaises_en_plus: z.number().int().min(0).max(100).default(0),
  })
  .strict();
const day = z
  .string()
  .regex(/^\d{4}-\d\d-\d\d$/)
  .refine((v) => {
    const t = Date.parse(v + "T12:00:00Z");
    return Number.isFinite(t) && new Date(t).toISOString().startsWith(v);
  });
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);
const line = z
  .string()
  .trim()
  .min(2)
  .max(180)
  .regex(/^[^<>\r\n]+$/);
const customer = z
  .object({
    nom: line,
    telephone: z
      .string()
      .trim()
      .regex(/^\+?[\d ().-]{8,20}$/)
      .refine((p) => p.replace(/\D/g, "").length >= 8),
    email: z
      .string()
      .trim()
      .email()
      .max(200)
      .regex(/^[^<>\r\n]+$/)
      .transform((s) => s.toLowerCase()),
    rue: line,
    code_postal: z.string().regex(/^\d{5}$/),
    ville: line,
    eau: z.boolean().optional(),
    electricite: z.boolean().optional(),
  })
  .strict();
const quote = z
  .object({
    date: day,
    heure: time,
    panier: z.array(item).min(1).max(12),
    prix: z.number(),
    minutes: z.number().int(),
    expire: z.number().int(),
  })
  .strict();
// A short private reference survives tool retries without putting personal details in storage.
let offerTable: Promise<void> | undefined;
async function offers() {
  const db = bookingDatabase();
  offerTable ??= db
    .begin(async (tx) => {
      await tx`SELECT pg_advisory_xact_lock(194647484, 2)`;
      await tx`CREATE TABLE IF NOT EXISTS cf_voice_offers (id text PRIMARY KEY, payload jsonb NOT NULL, created_at timestamptz NOT NULL DEFAULT now())`;
    })
    .then(() => {})
    .catch((error) => {
      offerTable = undefined;
      throw error;
    });
  await offerTable;
  return db;
}
const sha = (s: string) => createHash("sha256").update(s).digest("hex");
function equal(a: string, b: string) {
  return a.length === b.length && timingSafeEqual(Buffer.from(a, "utf8"), Buffer.from(b, "utf8"));
}
function cartFor(items: z.infer<typeof item>[]) {
  const cart = items.flatMap((i) => {
    const service = SERVICES.find((s) => s.formules.some((f) => f.id === i.formule));
    const base = service?.formules.find((f) => f.id === i.formule);
    if (!service || !base) throw Error("FORMULE_INCONNUE");
    const formule = withAdditionalChairs(base, i.chaises_en_plus);
    if (
      i.options.some((o) => !formule.options.some((opt) => opt.id === o)) ||
      new Set(i.options).size !== i.options.length
    )
      throw Error("OPTION_INCOMPATIBLE");
    return Array.from({ length: i.quantite }, () => ({ service, formule, options: i.options }));
  });
  if (cart.length > 20) throw Error("PANIER_TROP_GRAND");
  return cart;
}
export function eligible(date: string, heure: string, duration: number, now = Date.now()) {
  const [yy, mm, dd] = date.split("-").map(Number);
  const [hh, min] = heure.split(":").map(Number);
  const minutes = hh! * 60 + min!;
  return (
    minutes >= 480 &&
    minutes <= 1260 &&
    (minutes - 480) % (duration + 20) === 0 &&
    parisLocalToUtc(yy!, mm!, dd!, hh!, min!).getTime() > now + 86400000
  );
}
function catalog(service?: string) {
  return SERVICES.filter((s) => !service || s.id === service).map((s) => ({
    service: s.label,
    id: s.id,
    description: s.desc,
    inclusions: s.features,
    formules: s.formules.map((f) => ({
      id: f.id,
      nom: f.name,
      description: f.desc,
      euros: f.price,
      minutes: f.durationMin,
      options: f.options.map((o) => ({
        id: o.id,
        nom: o.name,
        description: o.desc,
        euros: o.price,
      })),
    })),
  }));
}
export async function voiceResponse(request: Request): Promise<Response> {
  const reply = (body: unknown, status = 200) =>
    Response.json(body, {
      status,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  if (request.method !== "POST") return reply({ erreur: "POST_REQUIS" }, 405);
  const secret = request.headers.get("x-cleanfresh-agent") ?? "";
  if (!process.env.BENJAMIN_KEY_SHA256 || !equal(sha(secret), process.env.BENJAMIN_KEY_SHA256))
    return reply({ erreur: "ACCES_REFUSE" }, 401);
  try {
    const raw = await request.text();
    if (raw.length > 18000) return reply({ erreur: "REQUETE_TROP_LONGUE" }, 413);
    const { action, demande } = z
      .object({
        action: z.enum([
          "catalogue",
          "proposer",
          "confirmer",
          "devis",
          "demander_annulation",
          "annuler",
          "informer",
        ]),
        demande: z.string().max(16000).optional(),
      })
      .parse(JSON.parse(raw));
    const data = JSON.parse(demande ?? "{}");
    if (action === "informer") return reply(information(data));
    if (action === "catalogue") {
      const filter = z
        .object({
          service: z.enum(["canape", "tapis", "matelas", "auto", "cuir", "moquette"]).optional(),
        })
        .parse(data);
      return reply({ services: catalog(filter.service), sur_devis: quoteServices, devise: "EUR" });
    }
    if (action === "devis") return reply(await voiceQuote(data));
    if (action === "demander_annulation") return reply(await startVoiceCancel(data));
    if (action === "annuler") return reply(await finishVoiceCancel(data));
    if (action === "proposer") {
      const q = quote
        .pick({ date: true, heure: true, panier: true })
        .extend({
          jour_semaine: z
            .enum(["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"])
            .optional(),
        })
        .strict()
        .parse(data);
      const weekday = new Date(q.date + "T12:00:00Z").toLocaleDateString("fr-FR", {
        weekday: "long",
        timeZone: "Europe/Paris",
      });
      if (q.jour_semaine && weekday !== q.jour_semaine)
        return reply({ statut: "DATE_A_PRECISER", date: q.date, jour_reel: weekday });
      const cart = cartFor(q.panier);
      const { price, duration } = bookingTotals(cart);
      const horaires = [];
      for (let m = 480; m <= 1260; m += duration + 20) {
        const h =
          String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
        if (eligible(q.date, h, duration)) horaires.push(h);
      }
      if (!horaires.includes(q.heure))
        return reply({ statut: "HORAIRE_INCOMPATIBLE", horaires_a_verifier: horaires });
      const available = await withBookingLock(
        async (guard) =>
          (await guard.available(q.date, q.heure, duration)) &&
          (await checkSlotAvailable(q.date, q.heure, duration)),
      );
      if (!available)
        return reply({
          statut: "OCCUPE",
          horaires_a_verifier: horaires.filter((h) => h !== q.heure),
        });
      const proposal = {
        date: q.date,
        heure: q.heure,
        panier: q.panier,
        prix: price,
        minutes: duration,
        expire: Date.now() + 20 * 60000,
      };
      const db = await offers();
      const reference = randomBytes(10).toString("hex");
      await db`DELETE FROM cf_voice_offers WHERE created_at < now() - interval '2 days'`;
      await db`INSERT INTO cf_voice_offers(id,payload) VALUES(${reference},${db.json(proposal)})`;
      return reply({
        statut: "DISPONIBLE",
        date: q.date,
        jour: weekday,
        heure: q.heure,
        prix_euros: price,
        minutes: duration,
        prestations: bookingItems(cart),
        offre: reference,
      });
    }
    const input = z
      .object({
        offre: z.string().regex(/^[a-f0-9]{20}$/),
        accord: z.literal(true),
        client: customer,
      })
      .strict()
      .parse(data);
    const db = await offers();
    const rows =
      await db`SELECT payload FROM cf_voice_offers WHERE id = ${input.offre} AND created_at > now() - interval '2 days'`;
    if (!rows.length) return reply({ statut: "OFFRE_INVALIDE" });
    const q = quote.parse(rows[0]!.payload);
    const cart = cartFor(q.panier);
    const { price, duration } = bookingTotals(cart);
    const c = input.client;
    const items = bookingItems(cart).map((i, n) => ({
      ...i,
      additional_chairs: cart[n]?.formule.additionalChairs ?? 0,
    }));
    const fingerprint = sha(JSON.stringify([q.date, q.heure, items, c]));
    const eventId = "cf" + sha(JSON.stringify([q.date, q.heure, c.email]));
    const { findVoiceBooking } = await import("./voiceEvent.server");
    const prior = await findVoiceBooking(eventId, fingerprint);
    if (prior)
      return reply({
        statut: "CONFIRME",
        deja_enregistre: true,
        emails: prior.emailSent ? "ENVOYES" : "EN_ATTENTE",
      });
    if (
      q.expire < Date.now() ||
      !eligible(q.date, q.heure, duration) ||
      q.prix !== price ||
      q.minutes !== duration
    )
      return reply({ statut: "NOUVELLE_OFFRE_NECESSAIRE" });
    const hasAuto = cart.some(x => x.service.id === "auto" || x.formule.id === "cuir-auto");
    if (hasAuto && !c.electricite)
      return reply({
        statut: "PRISE_ELECTRIQUE_REQUISE",
        message: "Une prise électrique à moins de 60 m du véhicule est indispensable pour confirmer la réservation.",
      });
    const result = await createBooking(
      {
        items,
        total_price: price,
        duration_min: duration,
        booking_date: q.date,
        booking_time: q.heure,
        client_name: c.nom,
        client_phone: c.telephone,
        client_email: c.email,
        client_street: c.rue,
        client_zip: c.code_postal,
        client_city: c.ville,
        auto_access: hasAuto ? { electricity: true } : undefined,
        cancel_token: "pending",
        gcal_event_id: eventId,
      },
      fingerprint,
    );
    if (!result.success)
      return reply({
        statut: result.error === "SLOT_TAKEN" ? "OCCUPE" : "CONFIRMATION_NON_VERIFIEE",
      });
    return reply({
      statut: "CONFIRME",
      date: q.date,
      heure: q.heure,
      prix_euros: price,
      emails: result.emailSent ? "ENVOYES" : "EN_ATTENTE",
    });
  } catch (e) {
    const inputError =
      e instanceof z.ZodError ||
      e instanceof SyntaxError ||
      ["FORMULE_INCONNUE", "OPTION_INCOMPATIBLE", "PANIER_TROP_GRAND"].includes(
        (e as Error).message,
      );
    return reply(
      {
        statut: inputError ? "DEMANDE_A_PRECISER" : "CONFIRMATION_NON_VERIFIEE",
        ...(e instanceof z.ZodError ? { champs: e.issues.map((i) => i.path.join(".")) } : {}),
      },
      inputError ? 400 : 503,
    );
  }
}
