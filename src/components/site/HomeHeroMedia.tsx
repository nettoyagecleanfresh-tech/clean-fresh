import { useEffect, useRef, useState } from "react";
import desktopPoster from "@/assets/accueil-nettoyage-3d.webp";
import desktopVideo from "@/assets/accueil-nettoyage-3d.mp4";
import tabletPoster from "@/assets/accueil-tablette.webp";
import tabletVideo from "@/assets/accueil-tablette.mp4";
import phonePoster from "@/assets/accueil-mobile.webp";
import phoneVideo from "@/assets/accueil-mobile.mp4";
import landscapePoster from "@/assets/accueil-mobile-paysage.webp";
import landscapeVideo from "@/assets/accueil-mobile-paysage.mp4";

const desktop = { poster: desktopPoster, video: desktopVideo, width: 1600, height: 760 };
const renditions = [
  { media: "(orientation: landscape) and (max-width: 1000px) and (max-height: 500px)", poster: landscapePoster, video: landscapeVideo, width: 960, height: 456 },
  { media: "(max-width: 599px)", poster: phonePoster, video: phoneVideo, width: 768, height: 768 },
  { media: "(max-width: 1199px), (any-pointer: coarse) and (max-width: 1440px) and (max-aspect-ratio: 3/2)", poster: tabletPoster, video: tabletVideo, width: 1088, height: 816 },
] as const;

export function HomeHeroMedia() {
  const frame = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const resumeTime = useRef(0);
  const [format, setFormat] = useState<typeof desktop | null>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [userWantsMotion, setUserWantsMotion] = useState<boolean | null>(null);
  const [playingFile, setPlayingFile] = useState("");
  const [blockedFile, setBlockedFile] = useState("");
  const shouldPlay = userWantsMotion ?? !reducedMotion;

  useEffect(() => {
    const queries = renditions.map(item => window.matchMedia(item.media));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let selected: typeof desktop | null = null;
    const selectFormat = () => {
      const match = renditions[queries.findIndex(query => query.matches)] ?? desktop;
      if (match === selected) return;
      // All edits have the same timeline. Keep the current cleaning stroke on rotation.
      const current = player.current;
      if (current && current.readyState >= 2) resumeTime.current = current.currentTime;
      selected = match;
      setFormat(match);
    };
    const updateMotion = () => setReducedMotion(motion.matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false));
    if (frame.current) observer.observe(frame.current);
    selectFormat();
    updateMotion();
    queries.forEach(query => query.addEventListener("change", selectFormat));
    motion.addEventListener("change", updateMotion);
    return () => {
      observer.disconnect();
      queries.forEach(query => query.removeEventListener("change", selectFormat));
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  function play(video: HTMLVideoElement) {
    video.defaultMuted = true;
    video.muted = true;
    void video.play().catch((error: DOMException) => {
      if (player.current === video && error.name === "NotAllowedError") {
        setBlockedFile(video.getAttribute("src") ?? "");
      }
    });
  }

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    let layoutFrame = 0;
    const update = () => {
      if (visible && !document.hidden && shouldPlay) {
        if (video.paused) play(video);
      } else {
        video.pause();
      }
    };
    const afterLayout = () => {
      cancelAnimationFrame(layoutFrame);
      layoutFrame = requestAnimationFrame(update);
    };
    update();
    document.addEventListener("visibilitychange", update);
    window.addEventListener("pageshow", update);
    window.addEventListener("resize", afterLayout);
    video.addEventListener("canplay", update);
    return () => {
      cancelAnimationFrame(layoutFrame);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pageshow", update);
      window.removeEventListener("resize", afterLayout);
      video.removeEventListener("canplay", update);
    };
  }, [format, shouldPlay, visible]);

  const offerPlay = !shouldPlay || blockedFile === format?.video;
  return (
    <div ref={frame} className="home-hero-media">
      <picture aria-hidden="true">
        {renditions.map(item => (
          <source key={item.video} media={item.media} srcSet={item.poster} width={item.width} height={item.height} />
        ))}
        <img src={desktop.poster} width={desktop.width} height={desktop.height} alt="" fetchPriority="high" />
      </picture>
      {format && (
        <video key={format.video} ref={player} src={format.video} poster={format.poster} muted playsInline
          autoPlay={visible && shouldPlay} loop preload="none" disablePictureInPicture aria-hidden="true" tabIndex={-1}
          onLoadedMetadata={event => {
            const video = event.currentTarget;
            if (resumeTime.current > 0 && Number.isFinite(video.duration)) {
              video.currentTime = Math.min(resumeTime.current, Math.max(0, video.duration - 0.04));
            }
          }}
          onPlaying={() => { setPlayingFile(format.video); setBlockedFile(""); }}
          onError={() => setPlayingFile("")}
          className={playingFile === format.video ? "opacity-100" : "opacity-0"}
        />
      )}
      <div aria-hidden="true" className="home-hero-shade" />
      {format && (playingFile === format.video || offerPlay) && (
        <button type="button" onClick={() => {
          setUserWantsMotion(offerPlay);
          const video = player.current;
          if (!video) return;
          if (offerPlay) play(video);
          else video.pause();
        }}
          className="absolute right-3 top-3 z-10 rounded-full border border-white/35 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-950/90 focus-visible:outline-2 focus-visible:outline-white sm:right-4 sm:top-4">
          {offerPlay ? "Animer le fond" : "Figer le fond"}
        </button>
      )}
    </div>
  );
}
