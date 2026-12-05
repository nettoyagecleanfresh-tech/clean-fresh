import { Star } from "lucide-react";
import { GOOGLE_REVIEW_COUNT, GOOGLE_REVIEW_RATING_FR, GOOGLE_REVIEWS_URL } from "@/data/site";

export function BookingTrustBanner() {
  return (
    <a
      href={GOOGLE_REVIEWS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl border border-[#e6dfc7] bg-[#fffdf7] px-2 py-2 transition-colors hover:border-[#fbbc04]/70 hover:bg-[#fffaf0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-4"
    >
      <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-center sm:gap-x-3">
        <span className="text-xs font-bold text-[#1558a6] sm:text-sm">Google</span>
        <span className="inline-flex max-w-full items-center gap-x-1.5 sm:gap-x-3">
          <span className="flex min-w-0 items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="size-3 min-w-0 fill-[#fbbc04] text-[#fbbc04] sm:size-3.5" aria-hidden="true" />
            ))}
          </span>
          <span className="shrink-0 whitespace-nowrap text-xs font-bold text-foreground sm:text-sm">{GOOGLE_REVIEW_RATING_FR}/5</span>
        </span>
        <span className="text-[11px] text-muted-foreground sm:text-xs">
          {GOOGLE_REVIEW_COUNT} avis<span className="hidden sm:inline"> clients</span>
        </span>
        <span className="sr-only"> — Consulter la fiche de Clean&amp;Fresh (nouvel onglet)</span>
      </div>
    </a>
  );
}
