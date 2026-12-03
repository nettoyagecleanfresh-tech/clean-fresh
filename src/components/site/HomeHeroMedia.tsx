import { useEffect, useRef, useState } from "react";
import heroMobile from "@/assets/salon-vapeur-mobile.webp";
import heroPoster from "@/assets/accueil-nettoyage-3d.webp";
import heroVideo from "@/assets/accueil-nettoyage-3d.mp4";

// Include small portrait tablets while keeping landscape phones on the mobile photo.
const largeScreen = "(min-width: 600px) and (min-height: 600px), (min-width: 768px) and (hover: hover) and (pointer: fine)";

function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    let visible = false;
    const update = () => {
      if (visible && !document.hidden && !paused) {
        void video.play().catch(() => { /* The poster stays visible if autoplay is blocked. */ });
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      update();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [paused]);

  return (
    <>
      <video ref={ref} src={heroVideo} muted playsInline loop preload="none" disablePictureInPicture
        aria-hidden="true" tabIndex={-1} onPlaying={() => setHasFrame(true)} onError={() => setHasFrame(false)}
        className={`pointer-events-none absolute inset-0 size-full object-cover object-[64%_50%] transition-opacity duration-500 ${hasFrame ? "opacity-100" : "opacity-0"}`}
      />
      {hasFrame && (
        <button type="button" onClick={() => setPaused(!paused)}
          className="absolute right-4 top-4 z-10 rounded-full border border-white/35 bg-slate-950/65 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-950/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          {paused ? "Animer le fond" : "Figer le fond"}
        </button>
      )}
    </>
  );
}

export function HomeHeroMedia() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const screen = window.matchMedia(largeScreen);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => setAnimate(screen.matches && !motion.matches && !connection?.saveData);
    update();
    screen.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      screen.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return (
    <>
      <picture aria-hidden="true" className="pointer-events-none absolute inset-0">
        <source media={largeScreen} srcSet={heroPoster} width={1440} height={688} />
        <img src={heroMobile} alt="" width={736} height={920} fetchPriority="high"
          className="block size-full object-cover object-[45%_55%] sm:object-[64%_50%]" />
      </picture>
      {animate && <HeroVideo />}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,19,0.58),rgba(8,14,19,0.49)_55%,rgba(8,14,19,0.62))] md:bg-[linear-gradient(95deg,rgba(5,20,38,0.88)_0%,rgba(5,24,44,0.79)_30%,rgba(5,23,42,0.47)_52%,rgba(4,21,36,0.06)_78%)]" />
    </>
  );
}
