import { Link } from "@tanstack/react-router";
import type { Realisation } from "@/data/realisations";
import { SERVICES } from "@/data/bookingCatalogue";

// Select a formula only when the published caption identifies it.
function galleryFormula(photo: Realisation, service: string) {
  if (service === "tapis" && /d[’']un tapis\b/i.test(photo.title)) return "tapis-1";
  if (service !== "canape") return "";
  if (/\bfauteuil\b/i.test(photo.title)) return "fauteuil";
  if (/canapé d[’']angle/i.test(photo.title)) return "canape-angle";
  if (/canapé (?:deux|trois|2|3) places/i.test(photo.title)) return "canape-2";
  return "";
}

export function RealisationBookingLink({ photo, service, from, className }: {
  photo: Realisation;
  service: string;
  from: "gallery" | "service_page";
  className: string;
}) {
  if (photo.src.endsWith("/tapis-professionnel-capitole.png")) {
    return <Link to="/contactez-nous" search={{ service: "tapis_pro" }} className={className}>Demander un devis pour un lot de tapis</Link>;
  }
  const formulaId = galleryFormula(photo, service);
  const formula = SERVICES.find(item => item.id === service)?.formules.find(item => item.id === formulaId);
  const label = formula ? `Réserver · ${formula.name} · ${formula.price} €` : "Voir les formules et réserver";
  return <Link to="/reserver" reloadDocument search={{ service, formule: formulaId, from }} className={className}>{label}</Link>;
}
