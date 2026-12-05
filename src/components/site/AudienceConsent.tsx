import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { audienceChoice, rememberAudience, removeAudienceCookies, setAudienceEnabled, publicAnalyticsPath } from '@/lib/googleAnalytics';

type ConsentControls = {
  undecided: boolean;
  managing: boolean;
  openSettings: () => void;
  choose: (allowed: boolean) => void;
};

const ConsentContext = createContext<ConsentControls | null>(null);

export function AudienceConsentProvider({ pathname, children }: { pathname: string; children: ReactNode }) {
  const [choice, setChoice] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);
  const [managing, setManaging] = useState(false);

  useEffect(() => {
    setChoice(audienceChoice());
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) setAudienceEnabled(choice === true, pathname);
  }, [ready, choice, pathname]);

  function choose(allowed: boolean) {
    rememberAudience(allowed);
    setAudienceEnabled(allowed, pathname);
    if (!allowed) removeAudienceCookies();
    setChoice(allowed);
    setManaging(false);
  }

  const controls = ready && publicAnalyticsPath(pathname)
    ? { undecided: choice === null, managing, openSettings: () => setManaging(true), choose }
    : null;
  return <ConsentContext.Provider value={controls}>{children}</ConsentContext.Provider>;
}

function ConsentPanel({ onChoose }: { onChoose: (allowed: boolean) => void }) {
  return (
    <section id="audience-cookie-options" aria-label="Choix des cookies de mesure d’audience" className="mx-auto my-2 max-w-lg rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-slate-800 lg:fixed lg:bottom-[calc(var(--site-actions-height)+0.5rem)] lg:left-5 lg:z-[60] lg:m-0 lg:w-[300px] lg:shadow-lg">
      <p className="text-sm leading-5 text-slate-700">
        Autorisez-vous Google Analytics à mesurer vos visites ?{' '}
        <a href="/politique-confidentialite" className="rounded-sm underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-sky-600">En savoir plus</a>
      </p>
      <div className="mt-1 grid grid-cols-2 gap-2">
        {[false, true].map(allowed => (
          <button key={String(allowed)} type="button" onClick={() => onChoose(allowed)} className="min-h-11 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-semibold hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-sky-600">
            {allowed ? 'Accepter' : 'Refuser'}
          </button>
        ))}
      </div>
    </section>
  );
}

export function AudienceConsentNotice() {
  const consent = useContext(ConsentContext);
  if (!consent?.undecided || consent.managing) return null;
  return <div className="px-3"><ConsentPanel onChoose={consent.choose} /></div>;
}

export function AudienceConsentSettings() {
  const consent = useContext(ConsentContext);
  const trigger = useRef<HTMLButtonElement>(null);
  if (!consent) return null;
  return (
    <div className="bg-background px-4 py-2 text-center text-xs">
      <button ref={trigger} type="button" aria-expanded={consent.managing} aria-controls={consent.managing ? 'audience-cookie-options' : undefined} onClick={consent.openSettings} className="min-h-11 underline underline-offset-4">Gérer mes cookies de mesure d’audience</button>
      {consent.managing && <ConsentPanel onChoose={allowed => {
        consent.choose(allowed);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </div>
  );
}
