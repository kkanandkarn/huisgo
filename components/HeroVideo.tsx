import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import useMediaQuery from "@mui/material/useMediaQuery";
import { HERO_VIDEOS } from "@/lib/content";

const RETRY_DELAY = 1500;
const after = (index: number) => (index + 1) % HERO_VIDEOS.length;

/**
 * Plays the hero clips one after another, in an endless loop, behind the hero
 * content. A finished clip stays on screen until the next one is really
 * playing, so the background never drops to black between clips.
 */
export default function HeroVideo() {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  // `active` is the clip that should play; `shown` is the one on screen, fading
  // in over `previous`. They differ only while the active clip is loading.
  const [active, setActive] = useState(0);
  const [{ shown, previous }, setScreen] = useState({ shown: -1, previous: -1 });

  useEffect(() => {
    const video = videos.current[active];
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    if (video.error) video.load();
    video.currentTime = 0;
    // Browsers may refuse autoplay (for example in low power mode). Load
    // failures are handled by onError.
    video.play().catch(() => {});
  }, [active, reducedMotion]);

  const advanceFrom = (index: number) =>
    setActive((current) => (current === index ? after(index) : current));

  return (
    // Isolated so the layers in here never rise above the hero text.
    <Box
      aria-hidden
      sx={{ position: "absolute", inset: 0, isolation: "isolate" }}
    >
      <Box sx={{ position: "absolute", inset: 0, opacity: 0.7 }}>
        {HERO_VIDEOS.map((src, index) => (
          <Box
            key={src}
            component="video"
            ref={(element: HTMLVideoElement | null) => {
              videos.current[index] = element;
            }}
            src={src}
            muted
            playsInline
            // Fetch the next clip early, but only once the current one is
            // playing so the two do not compete for bandwidth.
            preload={
              !reducedMotion &&
              (index === active || (shown === active && index === after(active)))
                ? "auto"
                : "none"
            }
            onPlaying={() => {
              if (index !== active) return;
              setScreen((screen) =>
                screen.shown === index
                  ? screen
                  : { shown: index, previous: screen.shown },
              );
            }}
            onEnded={() => advanceFrom(index)}
            // Skip a clip that fails to load; it is tried again next time round.
            onError={() => setTimeout(() => advanceFrom(index), RETRY_DELAY)}
            sx={{
              position: "absolute",
              inset: 0,
              width: 1,
              height: 1,
              objectFit: "cover",
              zIndex: index === shown ? 1 : 0,
              opacity: index === shown || index === previous ? 1 : 0,
              transition: index === shown ? "opacity 600ms ease" : "none",
            }}
          />
        ))}
      </Box>
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(#000 0%, rgb(0 0 0 / 0.15) 18%, rgb(0 0 0 / 0.25) 35%, rgb(0 0 0 / 0.8) 62%, #000 100%)",
        }}
      />
    </Box>
  );
}
