import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import widePhoto from "@/assets/salon-vapeur.webp";
import mobileAvif from "@/assets/salon-vapeur-mobile.avif";
import mobilePhoto from "@/assets/salon-vapeur-mobile.webp";
import wideSteam from "@/assets/salon-vapeur-anime.mp4";
import mobileSteam from "@/assets/salon-vapeur-mobile-anime.mp4";

const mobileQuery = "(max-width: 767px)";
const framing = "block h-full w-full object-cover object-[45%_55%] lg:object-[50%_60%]";

export function HomeHeroMedia() {
  // React emits high-priority image hints before the router's module preloads.
  preload(mobileAvif, { as: "image", media: mobileQuery, type: "image/avif", fetchPriority: "high" });
  preload(widePhoto, { as: "image", media: "(width > 767px)", type: "image/webp", fetchPriority: "high" });

  const backdrop = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const frame = backdrop.current;
    const video = player.current;
    if (!frame || !video) return;

    const mobile = window.matchMedia(mobileQuery);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    let onScreen = false;
    let canAnimate = false;
    let paintFrame = 0;
    let resumeAt = 0;
    let activeFile = "";

    const sync = () => {
      if (!canAnimate || !onScreen || document.hidden || reducedMotion.matches) {
        video.pause();
        return;
      }

      const file = mobile.matches ? mobileSteam : wideSteam;
      if (file !== activeFile) {
        if (video.readyState >= 2) resumeAt = video.currentTime;
        video.removeAttribute("data-playing");
        activeFile = file;
        video.src = file;
      }
      if (video.paused) void video.play().catch(() => { /* The original photo remains visible. */ });
    };

    const restoreTime = () => {
      if (resumeAt > 0 && video.duration > 0) video.currentTime = resumeAt % video.duration;
      resumeAt = 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry?.isIntersecting ?? false;
      sync();
    });
    // Let the responsive photo paint before the decorative movie uses the connection.
    const afterPageLoad = () => {
      paintFrame = requestAnimationFrame(() => {
        paintFrame = requestAnimationFrame(() => {
          canAnimate = true;
          sync();
        });
      });
    };
    if (document.readyState === "complete") afterPageLoad();
    else window.addEventListener("load", afterPageLoad, { once: true });
    observer.observe(frame);
    video.addEventListener("loadedmetadata", restoreTime);
    mobile.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("load", afterPageLoad);
      cancelAnimationFrame(paintFrame);
      video.removeEventListener("loadedmetadata", restoreTime);
      mobile.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  return (
    <div ref={backdrop} aria-hidden="true" className="home-steam pointer-events-none absolute inset-0">
      <picture className="absolute inset-0">
        <source media={mobileQuery} type="image/avif" srcSet={mobileAvif} width={736} height={920} />
        <source media={mobileQuery} srcSet={mobilePhoto} width={736} height={920} />
        <img src={widePhoto} width={1535} height={1024} fetchPriority="high" loading="eager" alt="" className={framing} />
      </picture>
      <video ref={player} muted playsInline loop preload="none" disablePictureInPicture tabIndex={-1}
        onPlaying={event => event.currentTarget.setAttribute("data-playing", "")}
        onError={event => event.currentTarget.removeAttribute("data-playing")}
        className={`absolute inset-0 opacity-0 data-[playing]:opacity-100 motion-reduce:hidden ${framing}`}
      />
    </div>
  );
}
