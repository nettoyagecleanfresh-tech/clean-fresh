import { RealisationBookingLink } from "@/components/site/RealisationBookingLink";
import { AutoPreparation } from "@/components/site/AutoPreparation";
import { AutoWeather } from "@/components/site/AutoWeather";
import { DesktopServiceProof, ProofPhoto, selectedPhotos } from "@/components/site/DesktopServiceProof";
import { serviceAdvice } from "@/data/serviceAdvice";
import { ServiceEssentials } from "@/components/site/ServiceEssentials";
import { serviceHeroPrices, serviceDisplayOptions } from "@/components/site/servicePresentation";
import { serviceIntent } from "@/lib/serviceIntent";
import { relatedServices } from "@/lib/relatedServices";
import { optionDescription } from "@/data/optionDescriptions";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CalendarCheck, Check, MapPin, Phone, Sparkles, ArrowRight, Clock, Star, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMMUNES, COMPANY, SERVICES, type Service, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEW_RATING_FR, GOOGLE_REVIEWS_URL } from "@/data/site";
import { ReviewsCarousel } from "@/components/site/ReviewsCarousel";
import { FadeIn } from "@/components/ui/fade-in";
import { SchemaService, SchemaFAQ, SchemaBreadcrumb } from "@/components/site/SchemaOrg";

const mobileButtonLayout = "max-md:h-auto max-md:min-h-11 max-md:max-w-full max-md:whitespace-normal max-md:text-center";

function getBookingServiceId(slug: string): string | null {
  if (slug.includes("canape")) return "canape";
  if (slug.includes("matelas")) return "matelas";
  if (slug.includes("tapis")) return "tapis";
  if (slug.includes("moquette")) return "moquette";
  if (slug.includes("auto")) return "auto";
  if (slug.includes("cuir")) return "cuir";
  return null;
}

const FORMULE_IMAGES: Record<string, string> = {
  // Canapé
  "fauteuil": "/images/canape/fauteuil.webp",
  "canape-2": "/images/canape/canape-2-3.webp",
  "canape-3": "/images/canape/canape-2-3.webp",
  "canape-angle": "/images/canape/canape-u-angle.webp",
  "canape-45": "/images/canape/canape-4-5.webp",
  "canape-u": "/images/canape/canape-u-angle.webp",
  "pouf": "/images/canape/pouf.webp",
  "chaise": "/images/canape/chaises-4.webp",
  "chaises-5": "/images/canape/chaises-5.webp",
  "chaises-6": "/images/canape/chaises-6.webp",
  // Tapis
  "tapis-1": "/images/tapis/1-tapis.webp",
  "tapis-2": "/images/tapis/2-tapis.webp",
  "tapis-3": "/images/tapis/3-tapis.webp",
  "moquette-petite": "/images/moquette/petite-piece.webp",
  "moquette-standard": "/images/moquette/piece-standard.webp",
  "moquette-grande": "/images/moquette/grande-piece.webp",
  // Auto
  "bronze": "/images/auto/bronze.webp",
  "argent": "/images/auto/argent.webp",
  "or": "/images/auto/or.webp",
  "siege": "/images/auto/renov.webp",
  // Matelas
  "matelas-enfant": "/images/matelas/enfant.webp",
  "matelas-1": "/images/matelas/1-place.webp",
  "matelas-2": "/images/matelas/2-places.webp",
  // Cuir
  "cuir-fauteuil": "/images/cuir/fauteuil.webp",
  "cuir-canape-2": "/images/cuir/canape-2.webp",
  "cuir-canape-4": "/images/cuir/canape-4.webp",
  "cuir-canape-angle": "/images/cuir/canapes-u-et-angle.webp",
  "cuir-pouf": "/images/cuir/pouf.webp",
  "cuir-chaise": "/images/cuir/chaises-4-marron.webp",
  "cuir-chaises-5": "/images/cuir/chaises-5-marron.webp",
  "cuir-chaises-6": "/images/cuir/chaises-6-marron.webp",
  "cuir-auto": "/images/cuir/sieges-auto-5-places.webp",
};

export function ServicePage({ service }: { service: Service }) {
  const [introExpanded, setIntroExpanded] = useState(false);
  const others = relatedServices(SERVICES, service, 3);
  const bookingServiceId = getBookingServiceId(service.slug);
  return (
    <>
      <SchemaService service={service} />
      <SchemaFAQ service={service} />
      <SchemaBreadcrumb service={service} />
      <ServicePageContent
        service={service}
        introExpanded={introExpanded}
        setIntroExpanded={setIntroExpanded}
        others={others}
        bookingServiceId={bookingServiceId}
      />
    </>
  );
}

function ServicePageContent({ service, introExpanded, setIntroExpanded, others, bookingServiceId }: {
  service: Service;
  introExpanded: boolean;
  setIntroExpanded: (v: boolean) => void;
  others: Service[];
  bookingServiceId: string | null;
}) {
  const serviceOptions = serviceDisplayOptions(bookingServiceId);
  const heroPrices = serviceHeroPrices(bookingServiceId);
  const isAuto = bookingServiceId === "auto";
  const intent = serviceIntent(service.slug);
  const quoteSearch = intent.kind === "quote" ? { service: intent.service } : {};

  
  const advice = serviceAdvice[service.slug];
  const categoryImages = selectedPhotos(service.slug, bookingServiceId);

  return (
    <div className="pb-24 max-md:wrap-anywhere lg:pb-0">

      {/* ── BREADCRUMB ── */}
      <nav aria-label="Fil d'Ariane" className={`mx-auto max-w-6xl px-4 pt-3 pb-1 ${isAuto ? "max-sm:sr-only max-sm:focus-within:not-sr-only" : ""}`}>
        <ol className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-xs text-muted-foreground">
          <li><Link to="/" className="hover:text-primary transition-colors">Accueil</Link></li>
          <li className="inline-flex items-baseline gap-1.5">
            <span aria-hidden="true" className="text-border">›</span>
            <Link to="/nos-services" className="whitespace-nowrap hover:text-primary transition-colors">Nos services</Link>
          </li>
          <li aria-current="page" className="inline-flex max-w-full items-baseline gap-1.5 text-foreground font-medium">
            <span aria-hidden="true" className="text-border">›</span>
            <span className="min-w-0">{service.navLabel}</span>
          </li>
        </ol>
      </nav>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-hero-gradient text-ink-foreground">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-primary/20 blur-3xl" />
        <div className={`relative mx-auto max-w-4xl px-4 py-8 md:py-20 text-center ${isAuto ? "max-md:flex max-md:flex-col max-md:px-3 max-md:py-3" : ""}`}>
          <span className={`inline-flex items-center gap-2 rounded-full border border-ink-foreground/20 bg-ink-foreground/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider backdrop-blur ${isAuto ? "max-md:hidden" : ""}`}>
            <MapPin className="size-3" /> Toulouse & Haute-Garonne
          </span>
          <h1 className={`mt-3 text-3xl font-bold leading-tight tracking-tight md:mt-5 md:text-6xl ${isAuto ? "max-md:order-first max-md:mt-0 max-md:text-[clamp(1.125rem,5vw,1.65rem)]" : ""}`}>
            {service.h1}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ink-foreground/75 md:mt-5 md:text-base">
            {service.subtitle}
          </p>
          {bookingServiceId === "canape" && (
            <p className="mt-2 text-sm text-white">Votre canapé est en cuir ? Consultez le <Link to="/nettoyage-cuir-toulouse" className="font-semibold underline underline-offset-4">nettoyage du cuir</Link>.</p>
          )}
          {heroPrices && bookingServiceId && <div className={`mx-auto mt-5 max-w-2xl rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-left shadow-sm ${isAuto ? "max-md:-order-1 max-md:mt-2 max-md:w-full max-md:p-2" : ""}`}>
            <p className="mb-2 text-sm font-semibold text-white">Choisissez votre formule</p>
            <ul className={bookingServiceId === "auto" ? "grid grid-cols-2 gap-2" : "grid gap-2 sm:grid-cols-3"}>
              {heroPrices.map(price => {
                const cardClass = "flex min-h-12 h-full flex-wrap items-center justify-between gap-2 rounded-lg border border-white/25 px-3 py-2 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white";
                const search = { service: bookingServiceId, formule: price.id, from: "service_page" };
                const label = <>
                  <span className="text-sm leading-5">{price.label}{bookingServiceId === "auto" && <span className="block text-xs text-white/85">{price.duration}</span>}</span>
                  <strong className="whitespace-nowrap">{price.price} ›</strong>
                </>;
                return (
                  <li key={price.id}>
                    {bookingServiceId === "auto" ? (
                      <a href={`/reserver?${new URLSearchParams(search)}`} aria-label={`${price.label} ${price.duration} ${price.price}`} data-conversion-location="service_hero" className={`${cardClass} touch-manipulation scroll-mt-36 scroll-mb-24 max-md:grid max-md:content-center max-md:justify-normal max-md:gap-0 max-md:px-2 max-md:py-1.5`}>
                        <span className="text-sm font-semibold leading-tight md:hidden">{price.label.split(" · ")[0]}</span>
                        <span className="mt-1 flex flex-wrap items-baseline justify-between gap-x-1 text-xs md:hidden">
                          <span>{price.duration}</span><strong className="whitespace-nowrap">{price.price} ›</strong>
                        </span>
                        <span className="hidden md:contents">{label}</span>
                      </a>
                    ) : (
                      <Link to="/reserver" reloadDocument search={search} data-conversion-location="service_hero" className={cardClass}>{label}</Link>
                    )}
                  </li>
                );
              })}
            </ul>
            {bookingServiceId === "auto" && (
              <div className="mt-3 text-sm text-white">
                <ul aria-label="Contenu des packs" className="mb-3 grid gap-1 text-xs leading-relaxed md:hidden">
                  {heroPrices.filter(price => price.id !== "siege").map(price => (
                    <li key={price.id}>{price.label}</li>
                  ))}
                </ul>
                <p>Prévoyez une prise électrique à 60 m maximum du véhicule.</p>
                <a href="#resultats" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Voir les photos avant et après du nettoyage auto</a>
              </div>
            )}
            <p className="mt-1 text-xs leading-5 text-white/80">Selon la formule et les options choisies. Aucun paiement en ligne : règlement en fin de prestation.</p>
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-white">
              <span className="inline-flex items-center gap-2 whitespace-nowrap"><Star className="size-4 shrink-0 fill-amber-300 text-amber-300" aria-hidden="true" />{GOOGLE_REVIEW_RATING_FR}/5</span>
              <span>· {GOOGLE_REVIEW_COUNT} avis Google</span>
            </p>
          </div>}
          <div className="mt-4 flex flex-wrap justify-center gap-2.5 md:mt-8">
            {service.booking ? (
              <Button
                asChild
                size="xl"
                className={`${mobileButtonLayout} bg-accent-gradient text-accent-foreground font-bold shadow-[var(--shadow-card)] hover:opacity-90 px-4 md:px-6 h-12 text-sm`}
              >
                {bookingServiceId ? (
                  <Link to="/reserver" reloadDocument search={{ service: bookingServiceId, formule: "", from: "service_page" }} data-conversion-location="service_hero">
                    <CalendarCheck className="size-4 mr-1.5" /> Voir toutes les formules et réserver
                  </Link>
                ) : (
                  <Link to="/formules">
                    <CalendarCheck className="size-4 mr-1.5" /> Réserver en ligne
                  </Link>
                )}
              </Button>
            ) : (
              <Button asChild variant="cta" size="xl" className={`${mobileButtonLayout} px-4 md:px-6 h-10 md:h-12 text-xs md:text-sm`}>
                <Link to="/contactez-nous" search={quoteSearch}>{service.slug === "/nettoyage-diogene-toulouse" ? "Demander un devis confidentiel" : "Devis gratuit sous 24h"}</Link>
              </Button>
            )}
            <Button asChild variant="onDark" size="xl" className={`${mobileButtonLayout} px-4 md:px-6 h-10 md:h-12 text-xs md:text-sm`}>
              <a href={COMPANY.phoneHref}>
                <Phone className="size-4 mr-1.5" /> {COMPANY.phone}
              </a>
            </Button>
          </div>
          {service.slug === "/nettoyage-dappartement-ou-maison" && (
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/85">
              Vous rendez les clés ? Consultez le <Link to="/nettoyage-fin-de-bail-toulouse" className="font-semibold text-white underline underline-offset-4">nettoyage de fin de bail</Link>.
              {" "}Le chantier se termine ? Découvrez le <Link to="/nettoyage-de-fin-de-chantier-toulouse" className="font-semibold text-white underline underline-offset-4">nettoyage après travaux</Link>.
            </p>
          )}
          <div className="hidden md:flex mt-6 flex-wrap justify-center gap-4 text-xs text-ink-foreground/60">
            <span className="inline-flex items-center gap-1"><Clock className="size-3" /> {bookingServiceId ? "Tarifs en ligne" : "Devis sous 24 h"}</span>
            <span className="inline-flex items-center gap-1"><Check className="size-3" /> {bookingServiceId ? "Créneau au choix" : "Prestations détaillées au devis"}</span>
            <span className="inline-flex items-center gap-1"><Check className="size-3" /> Produits adaptés au support</span>
          </div>
        </div>
      </section>

      {bookingServiceId === "auto" && <div className="mx-auto max-w-2xl px-4"><AutoPreparation onAutoPage /></div>}
      <DesktopServiceProof slug={service.slug} bookingServiceId={bookingServiceId} />
      {bookingServiceId === "auto" && <AutoWeather />}
      <ServiceEssentials serviceId={bookingServiceId} />

      {/* ── DETAIL + TARIFS côte à côte ── */}
      <FadeIn delay={0.1}>
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">

            {/* Colonne gauche : intro + ce qu'on traite + problèmes */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Le service en détail</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">{service.detailTitle}</h2>
              {/* Affiche 2 paragraphes, le reste masqué */}
              {service.intro.slice(0, 2).map((p) => (
                <p key={p} className="mt-4 text-muted-foreground leading-relaxed">{p}</p>
              ))}
              {bookingServiceId === "tapis" && (
                <aside id="tapis-du-capitole" className="mt-4 scroll-mt-36 border-l-2 border-primary pl-4">
                  <h3 className="font-semibold">Les tapis du Théâtre du Capitole à Montaudran</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Le 6 octobre 2026, nous avons traité sur place six tapis couvrant 41,5 m². L’établissement a été facturé 250 € TTC pour ce lot, déplacement compris. Pour préparer une intervention dans vos locaux, indiquez les dimensions des tapis et l’heure de réouverture de la salle.</p>
                  <a href="/references/tapis-capitole.pdf" className="inline-flex min-h-11 items-center font-semibold text-primary underline">Voir les photos avant et après du Capitole (PDF)</a>
                </aside>
              )}
              {service.slug === "/nettoyage-diogene-toulouse" && (
                <>
                <article className="mt-6">
                  <h3 className="text-xl font-bold">Une chambre très encombrée, avant et après notre passage</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">La première photo montre l’encombrement de la chambre. La seconde montre la même pièce après notre intervention. Si vous nous contactez pour un proche, indiquez dès la demande quels meubles, papiers ou effets personnels vous souhaitez conserver.</p>
                  <a href="/nos-realisations#chambre-encombree" className="inline-flex min-h-11 items-center font-semibold text-primary underline">Voir l’avant/après de la chambre</a>
                </article>
                <p className="mt-4 text-muted-foreground">Pour un logement insalubre dont les pièces restent accessibles, consultez notre <Link to="/nettoyage-extreme-toulouse" className="text-primary underline">nettoyage de logement insalubre à Toulouse</Link>.</p>
                </>
              )}
              {service.slug === "/nettoyage-extreme-toulouse" && (
                <>
                  <p className="mt-4 text-muted-foreground">Découvrez en photos la remise au propre d’une <a href="/nos-realisations#salle-de-bain-encrassee" className="text-primary underline">salle de bain encrassée</a> et le nettoyage des <a href="/nos-realisations#cuisine-encrassee" className="text-primary underline">sols et surfaces d’une cuisine</a>.</p>
                  <p className="mt-4 text-muted-foreground">Lorsque des objets accumulés empêchent l’accès aux pièces, découvrez comment nous organisons le <Link to="/nettoyage-diogene-toulouse" className="text-primary underline">tri et le débarras après un syndrome de Diogène</Link>.</p>
                </>
              )}
              {service.slug === "/nettoyage-dappartement-ou-maison" && (
                <p className="mt-4 text-muted-foreground">Pour un <Link to="/nettoyage-extreme-toulouse" className="text-primary underline">logement insalubre ou très encrassé</Link>, précisez l’état des surfaces pour obtenir un devis adapté.</p>
              )}
              {service.slug === "/nettoyage-dappartement-ou-maison" && (
                <div id="salle-de-bain" className="mt-6 scroll-mt-24">
                  <h3 className="text-xl font-bold">Nettoyage de salle de bain à Toulouse</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">Pour faire nettoyer uniquement la salle de bain, indiquez les équipements concernés dans votre demande de devis. Une photo de la paroi de douche, du receveur ou de la robinetterie permet de distinguer les dépôts de calcaire des joints usés. Précisez aussi si le sol et les faïences murales sont à inclure.</p>
                </div>
              )}
              {service.slug === "/nettoyage-fin-de-bail-toulouse" && (
                <div className="mt-5">
                  <h3 className="font-semibold">Avant l’état des lieux, quelles photos envoyer ?</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">Photographiez la cuisine et la salle de bains dans leur ensemble, puis les points à reprendre de près. Pour les murs et plafonds, montrez la trace et son emplacement. Nous vérifions si la peinture supporte un nettoyage avant de proposer cette option.</p>
                  <a href="#duplex-fin-de-bail" className="inline-flex min-h-11 items-center font-medium text-primary underline">Voir le détail du devis pour un duplex de 52 m²</a>
                </div>
              )}
              {service.slug === "/nettoyage-dappartement-ou-maison" && (
                <div className="mt-5">
                  <h3 className="font-semibold">Que préciser pour un appartement ou une maison ?</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">Pour un appartement, indiquez l’étage, la présence d’un ascenseur et les possibilités de stationnement. Pour une maison, détaillez les niveaux, les escaliers et les pièces annexes à inclure. Pour les grandes baies, précisez si vous souhaitez aussi le <Link to="/nettoyage-de-vitres-toulouse" className="font-medium text-primary underline">lavage des vitres et des rails</Link>.</p>
                </div>
              )}
              {advice && (
                <aside className="mt-5 rounded-2xl border border-primary/15 bg-primary/5 p-5">
                  <h3 className="font-semibold leading-snug">{advice.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{advice.text}</p>
                  <a href={advice.href} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
                    {advice.label}
                  </a>
                </aside>
              )}
              {service.guide && (
                <p className="mt-4 text-muted-foreground">{service.guide.text} <Link to={service.guide.path} className="font-medium text-primary underline">{service.guide.link}</Link>.</p>
              )}
              {service.intro.length > 2 && (
                <>
                  <div id="service-intro-details" className={introExpanded ? "block" : "hidden"}>
                    {service.intro.slice(2).map((p) => (
                      <p key={p} className="mt-4 text-muted-foreground leading-relaxed">{p}</p>
                    ))}
                  </div>
                  <button
                    onClick={() => setIntroExpanded(!introExpanded)}
                    aria-expanded={introExpanded}
                    aria-controls="service-intro-details"
                    className="mt-3 flex min-h-11 items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    {introExpanded ? "Réduire" : "Lire la suite"}
                    <ChevronDown className={`size-4 transition-transform ${introExpanded ? "rotate-180" : ""}`} />
                  </button>
                </>
              )}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-secondary mb-3">
                    <Check className="size-5 text-primary" />
                  </div>
                  <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground mb-3">Ce que nous traitons</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {service.treated.map((t) => (
                      <li key={t} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-secondary mb-3">
                    <Sparkles className="size-5 text-primary" />
                  </div>
                  <h3 className="font-bold text-sm uppercase tracking-wide text-muted-foreground mb-3">Problèmes résolus</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {service.problems.map((t) => (
                      <li key={t} className="flex gap-2">
                        <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Colonne droite : tarifs (sticky sur desktop) */}
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Transparence</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">{isAuto ? "Tarifs du nettoyage intérieur de voiture" : "Tarifs clairs, sans surprise"}</h2>

              {service.prices ? (
                <>
                  <div className={`mt-4 ${service.prices.length > 3 ? "grid grid-cols-[repeat(auto-fit,minmax(min(100%,7.75rem),1fr))] gap-3 sm:grid-cols-2" : "space-y-3"}`}>
                    {service.prices.map((row) => {
                      const img = row.formuleId ? FORMULE_IMAGES[row.formuleId] : null;
                      const isGrid = service.prices!.length > 3;
                      return (
                        <div
                          key={row.label}
                          className="group flex flex-col rounded-xl border border-border bg-card p-3 shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]"
                        >
                          {row.formuleId?.startsWith("matelas-") && (
                            <span className="mb-2 text-center text-xs font-bold text-blue-700">Deux faces incluses</span>
                          )}
                          {img && (
                            <div className={`flex items-center justify-center w-full bg-slate-50 border border-slate-100 rounded-lg overflow-hidden p-1 mb-2 ${isGrid ? "h-20" : "h-20"}`}>
                              <img src={img} alt={row.label} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-200" loading="lazy" decoding="async" />
                            </div>
                          )}
                          <p className="text-sm font-semibold leading-snug">{row.label}</p>
                          {row.note && row.formuleId !== "canape-angle" && <p className="text-[10px] text-primary font-medium mt-0.5">{row.note}</p>}
                          <span className={`font-bold text-primary mt-1 ${isGrid ? "text-xl" : "text-2xl"}`}>{row.price}</span>
                          {bookingServiceId === "auto" && row.items && (
                            <ul className="mt-2 flex-1 space-y-1.5 text-[11px] leading-snug text-muted-foreground">
                              {row.items.map((item) => (
                                <li key={item} className="flex items-start gap-1.5">
                                  <Check className="mt-0.5 size-3 shrink-0 text-primary" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          <Button
                            asChild
                            className={`${mobileButtonLayout} mt-2 w-full bg-accent-gradient text-accent-foreground font-semibold hover:opacity-90 min-h-11 text-xs`}
                            size="sm"
                          >
                            {bookingServiceId ? (
                              <Link to="/reserver" reloadDocument search={{ service: bookingServiceId, formule: row.formuleId ?? "", from: "service_page" }}>
                                <CalendarCheck className="size-3 mr-1" /> Réserver
                              </Link>
                            ) : (
                              <Link to="/contactez-nous" search={quoteSearch}>
                                <ArrowRight className="size-3 mr-1" /> Demander un devis
                              </Link>
                            )}
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                  {service.priceNote && (
                    <p className="mt-3 text-sm text-muted-foreground">{service.priceNote}</p>
                  )}

                  {bookingServiceId && (
                    <a href={`/tarifs#section-${bookingServiceId}`} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
                      Comparer les tarifs et les options
                    </a>
                  )}
                  {/* Badge avis Google */}
                  <a
                    href={GOOGLE_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="@container mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] transition-shadow"
                  >
                    <div className="flex shrink-0 items-center justify-center size-9 rounded-lg bg-white border border-slate-100">
                      <svg viewBox="0 0 24 24" className="size-5" fill="none">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1 @max-[11rem]:order-2 @max-[11rem]:basis-full">
                      <div className="flex min-w-0 items-center gap-1">
                        <span aria-hidden="true" className="flex min-w-0 items-center gap-1 @max-[11rem]:gap-[3px]">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="size-3.5 min-w-0 fill-yellow-400 text-yellow-400" />
                          ))}
                        </span>
                        <span className="ml-1 shrink-0 whitespace-nowrap text-sm font-bold @max-[11rem]:ml-0">{GOOGLE_REVIEW_RATING_FR}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{GOOGLE_REVIEW_COUNT} avis sur Google</p>
                    </div>
                    <ArrowRight className="size-4 text-muted-foreground shrink-0 @max-[11rem]:ml-auto" />
                  </a>

                  {/* Urgence / disponibilité */}
                  {bookingServiceId && (
                    <div className="mt-3 flex items-center gap-2 rounded-xl bg-green-50 border border-green-200 px-4 py-2.5">
                      <span className="relative flex size-2.5 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full size-2.5 bg-green-500"></span>
                      </span>
                      <p className="text-xs font-semibold text-green-800">Consultez les créneaux disponibles en ligne</p>
                    </div>
                  )}

                  <Button
                    asChild
                    size="lg"
                    className={`${mobileButtonLayout} mt-3 w-full bg-accent-gradient text-accent-foreground font-bold hover:opacity-90`}
                  >
                    {bookingServiceId ? (
                      <Link to="/formules" search={{ service: bookingServiceId }}>
                        <CalendarCheck className="size-4 mr-2" /> Réserver en ligne
                      </Link>
                    ) : (
                      <Link to="/contactez-nous" search={quoteSearch}>
                        <ArrowRight className="size-4 mr-2" /> Demander un devis
                      </Link>
                    )}
                  </Button>
                </>
              ) : (
                <div className="mt-4 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
                  <p className="text-xl font-bold">Prestation sur devis personnalisé</p>
                  <p className="mt-2 text-muted-foreground">{service.priceNote}</p>
                  <a href="/tarifs#sur-devis" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
                      Comparer les prestations sur devis à Toulouse
                    </a>
                  {(service.slug === "/nettoyage-fin-de-bail-toulouse" || service.slug === "/nettoyage-dappartement-ou-maison") && (
                    <div className="mt-4">
                      <h3 className="font-semibold">Comment est calculé votre devis ?</h3>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">
                        <li>La surface et les pièces à nettoyer, par exemple une cuisine, deux chambres et une salle de bains.</li>
                        <li>L’état des surfaces et les équipements à traiter, comme un four ou des placards vidés.</li>
                        <li>L’accès au logement, l’étage, l’ascenseur et les meubles qui resteront en place.</li>
                        <li>Au moins une photo de l’état actuel. Une vue générale et un détail des zones difficiles facilitent le chiffrage.</li>
                      </ul>
                    </div>
                  )}
                  {service.slug === "/nettoyage-fin-de-bail-toulouse" && (
                    <aside id="duplex-fin-de-bail" className="mt-4 scroll-mt-36 border-l-2 border-primary pl-4">
                      <h3 className="font-semibold">Un duplex meublé de 52 m² avant la remise des clés à Toulouse</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Le 1er novembre 2026, nous avons nettoyé les deux niveaux, l’escalier, les placards vidés, la cuisine, les sanitaires et les faces accessibles de deux baies vitrées et d’un Velux. Le montant final de 500 € après remise correspond à ce chantier précis. L’électroménager, les murs et les plafonds étaient exclus du devis.</p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Pour préparer la prochaine remise de clés, indiquez sa date, les équipements à inclure et les meubles qui resteront sur place.</p>
                      <a href="/references/fin-de-bail-agences.pdf" className="inline-flex min-h-11 items-center font-semibold text-primary underline">Consulter la fiche chantier pour les agences (PDF)</a>
                    </aside>
                  )}
                  <Button asChild size="lg" className={`${mobileButtonLayout} mt-5 w-full bg-primary-gradient text-primary-foreground font-semibold hover:opacity-90`}>
                    <Link to="/contactez-nous" search={quoteSearch}>Demander mon devis gratuit</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ── OPTIONS ── */}
      {serviceOptions.length > 0 && (
        <section className="bg-secondary/60 py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-xl font-bold mb-1">Les options disponibles selon la formule</h2>
            <p className="text-sm text-muted-foreground mb-5">
              Options facultatives à ajouter lors de la réservation. Le prix exact dépend de la formule sélectionnée.
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {serviceOptions.map((opt) => (
                <div
                  key={opt.id}
                  className="relative flex flex-col rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex size-14 items-center justify-center rounded-xl bg-secondary text-primary">
                      {opt.icon}
                    </div>
                    {opt.popular && (
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary">
                        Populaire
                      </span>
                    )}
                  </div>
                  <p className="font-bold text-sm leading-snug">{opt.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed flex-1">{optionDescription(opt.name, opt.desc, bookingServiceId === "auto")}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Supplément</span>
                    <span className="font-bold text-primary">+{opt.price} €</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── ZONE + SALISSURES ── */}
      <FadeIn delay={0.1}>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Déplacement</p>
            {isAuto ? (
              <>
                <h2 className="mt-2 text-3xl font-bold tracking-tight">Où faire nettoyer votre voiture autour de Toulouse ?</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">Nous avons nettoyé des habitacles à <a href="/nettoyage-colomiers#local-intervention" className="text-primary underline">Colomiers en septembre 2026</a> et à <a href="/nettoyage-tournefeuille#local-intervention" className="text-primary underline">Tournefeuille en octobre 2026</a>. Chez vous ou au travail, prévoyez une place accessible et une prise électrique à 60 m maximum.</p>
                <Link to="/nettoyage-toulouse" hash="communes" className="inline-flex min-h-11 items-center font-semibold text-primary underline">Voir la zone desservie autour de Toulouse</Link>
              </>
            ) : (
              <>
                <h2 className="mt-2 text-3xl font-bold tracking-tight">Notre zone d'intervention</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  Nous nous déplaçons dans toute la métropole toulousaine, chez les particuliers comme chez les professionnels.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {COMMUNES.map((c) => {
                    // Slugify : supprime les accents via Unicode NFD + ̀-ͯ, puis met en minuscules et remplace espaces/apostrophes
                    const slug = c.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/['\s]/g, "-");
                    return (
                      <li key={c} className="rounded-full border border-border bg-card text-sm text-muted-foreground overflow-hidden">
                        <Link to={`/nettoyage-${slug}` as "/nettoyage-toulouse"} className="inline-flex min-h-11 items-center px-3 py-1 hover:text-primary transition-colors">
                          {c}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
            <a href="/tarifs#deplacement" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
              Déplacement offert jusqu’à 20 km de Toulouse · Voir les frais au-delà
            </a>
          </div>
          {service.soils && (
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Efficacité</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">Salissures traitées</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.soils.map((s) => (
                  <li
                    key={s}
                    className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium shadow-[var(--shadow-soft)]"
                  >
                    <Check className="size-4 shrink-0 text-primary" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
      </FadeIn>

      {/* ── AVANT / APRÈS ── */}
      {categoryImages.length > 0 && <FadeIn delay={0.2}>
        <section className="bg-secondary/60 py-16">
          <div className="mx-auto max-w-6xl px-4">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Nos réalisations</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">{isAuto ? "Avant et après le nettoyage des sièges et de l’habitacle" : "Nos interventions en images"}</h2>
          <p className="mt-3 text-muted-foreground">
            Photos réelles prises sur nos chantiers à Toulouse et dans l'agglomération.
          </p>
          <div className={`mt-8 grid items-start gap-5 ${categoryImages.length === 1 ? "mx-auto max-w-xl" : "sm:grid-cols-2"}`}>
            {categoryImages.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)] transition-transform hover:-translate-y-0.5"
              >
                <ProofPhoto photo={photo} />
                <figcaption className="p-5 text-sm">
                  <p className="font-semibold text-foreground">{photo.title}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{photo.description}</p>
                  {bookingServiceId && <RealisationBookingLink photo={photo} service={bookingServiceId} from="service_page" className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4" />}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-2xl text-xs leading-5 text-muted-foreground">Chaque support réagit différemment : le résultat dépend de la matière, de l’état initial et de l’ancienneté des taches.</p>
            <Link to="/nos-realisations" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline">Voir toutes nos réalisations <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
            </div>
        </section>
      </FadeIn>}

      {/* ── AVIS CLIENTS ── */}
      <ReviewsCarousel key={service.slug} category={intent.service} subject={service.short} />

      {/* ── MÉTHODE ── */}
      <FadeIn delay={0.1}>
        <section className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Notre savoir-faire</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight">{service.methodTitle}</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {service.method.map((step, i) => (
            <li
              key={step}
              className="relative rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-primary-gradient text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)]">
                {i + 1}
              </span>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{step}</p>
            </li>
          ))}
          </ol>
        </section>
      </FadeIn>

      {/* ── FAQ ── */}
      {service.faq && service.faq.length > 0 && (
        <FadeIn delay={0.1}>
          <section className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Questions fréquentes</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            FAQ — {service.short}
          </h2>
          <div className="mt-8 space-y-3">
            {service.faq.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="shrink-0 text-xl text-muted-foreground transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </FadeIn>
      )}

      {/* ── CTA RÉSERVATION ── */}
      <FadeIn delay={0.2}>
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="relative overflow-hidden rounded-3xl bg-hero-gradient px-6 py-14 text-center text-ink-foreground shadow-[var(--shadow-card)]">
          <div className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl font-bold md:text-4xl">{bookingServiceId ? "Prêt à réserver ?" : "Un nettoyage à faire chiffrer ?"}</h2>
            <p className="mx-auto mt-3 max-w-xl text-ink-foreground/75">
              {bookingServiceId
                ? "Choisissez votre formule et consultez les créneaux disponibles, ou appelez-nous pour être conseillé."
                : "Décrivez votre besoin pour recevoir un devis gratuit sous 24h. Joignez au moins une photo de la zone à nettoyer. Le créneau est confirmé après accord et réception de l’acompte."}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button
                asChild
                size="xl"
                className={`${mobileButtonLayout} bg-accent-gradient text-accent-foreground font-bold hover:opacity-90`}
              >
                {bookingServiceId ? (
                  <Link to="/formules" search={{ service: bookingServiceId }}>
                    <CalendarCheck /> Réserver en ligne
                  </Link>
                ) : (
                  <Link to="/contactez-nous" search={quoteSearch}>
                    <CalendarCheck /> Demander mon devis
                  </Link>
                )}
              </Button>
              <Button asChild variant="onDark" size="xl" className={mobileButtonLayout}>
                <Link to="/contactez-nous" search={quoteSearch}>Devis gratuit</Link>
              </Button>
              <Button asChild variant="onDark" size="xl" className={mobileButtonLayout}>
                <a href={COMPANY.phoneHref}>
                  <Phone /> {COMPANY.phone}
                </a>
              </Button>
            </div>
          </div>
          </div>
        </section>
      </FadeIn>

      {/* ── AUTRES SERVICES ── */}
      {/* ── AUTRES SERVICES ── */}
      <FadeIn delay={0.1}>
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <h2 className="text-2xl font-bold tracking-tight">Prestations complémentaires à Toulouse</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground"><Link to="/nos-services" className="font-semibold text-primary underline underline-offset-4">Voir les 13 prestations de Clean&amp;Fresh</Link></p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((s) => (
            <Link
              key={s.slug}
              to={s.slug}
              className="group flex items-center justify-between rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]"
            >
              <div>
                <p className="font-semibold group-hover:text-primary transition-colors">{s.navLabel}</p>
                <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{s.subtitle}</p>
              </div>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
            </Link>
          ))}
        </div>
        <Link to="/nos-services" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline">Voir tous nos services à Toulouse <ArrowRight className="size-4" aria-hidden="true" /></Link>
      </section>
      </FadeIn>
    </div>
  );
}
