import { useState } from "react";
import { ChevronDown } from "lucide-react";

const photos = {
  canape: [
    { src: "/realisations/photo-29.webp", label: "Canapé d’angle", alt: "Canapé d’angle gris avant et après le nettoyage des accoudoirs et des assises" },
    { src: "/realisations/photo-17.webp", label: "Deux places", alt: "Canapé deux places en tissu clair avant et après le détachage des assises" },
  ],
  tapis: [
    { src: "/images/optimized-realisations/detachage-tapis-clair-960.webp", label: "Tapis à losanges", alt: "Tapis écru à losanges noirs avant et après nettoyage, côte à côte" },
    { src: "/realisations/photo-36.webp", label: "Tapis de salon", alt: "Tapis clair dans un salon, avec la différence entre les zones avant et après le passage" },
  ],
} as const;

export function CampaignResults({ service, expanded }: { service: "canape" | "tapis"; expanded: boolean }) {
  const [index, setIndex] = useState(0);
  const items = photos[service];
  const photo = items[index] ?? items[0];
  const wide = service === "tapis" && index === 0;
  return (
    <details open={expanded} className="group mb-4 rounded-2xl border border-sky-200 bg-sky-50 text-slate-900">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-2xl px-3 py-2 focus-visible:outline-2 focus-visible:outline-sky-700 [&::-webkit-details-marker]:hidden">
        <img src={items[0].src} alt="" width={service === "canape" ? 900 : 960} height={service === "canape" ? 1200 : 640}
          decoding="async" className="h-14 w-auto shrink-0 rounded-lg group-open:hidden" />
        <span className="flex-1 text-sm font-bold leading-snug text-sky-900">
          {service === "canape" ? "Canapés avant et après" : "Tapis avant et après"}
          <span className="block text-xs font-medium text-slate-600">Deux nettoyages à Toulouse</span>
        </span>
        <ChevronDown aria-hidden="true" className="size-5 shrink-0 group-open:rotate-180" />
      </summary>
      <div className="px-3 pb-3 text-center">
        <div className="mb-2 flex flex-wrap justify-center gap-2">
          {items.map((item, i) => (
            <button type="button" key={item.src} aria-pressed={i === index} onClick={() => setIndex(i)}
              className="min-h-11 rounded-xl border border-sky-200 bg-white px-3 py-1 text-sm font-semibold text-sky-900 aria-pressed:border-sky-800 aria-pressed:bg-sky-800 aria-pressed:text-white">
              {item.label}
            </button>
          ))}
        </div>
        <img key={photo.src} src={photo.src} alt={photo.alt} width={wide ? 960 : 900} height={wide ? 640 : 1200}
          loading="lazy" decoding="async" className="mx-auto max-h-[52svh] w-auto max-w-full rounded-xl object-contain" />
        <p className="mt-2 text-xs text-slate-600">Le résultat dépend du textile et de l’ancienneté des taches.</p>
        <button type="button" className="mt-2 min-h-11 rounded-xl bg-sky-800 px-5 text-sm font-bold text-white hover:bg-sky-900"
          onClick={event => {
            const panel = event.currentTarget.closest("details");
            if (panel) panel.open = false;
            const form = document.getElementById("booking-start");
            form?.focus({ preventScroll: true });
            form?.scrollIntoView({ block: "start" });
          }}>
          Continuer ma réservation
        </button>
      </div>
    </details>
  );
}
