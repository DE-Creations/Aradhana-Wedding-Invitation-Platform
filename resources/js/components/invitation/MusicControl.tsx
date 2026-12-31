import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

/** Slow swell used when the invitation opens. */
const OPENING_FADE_MS = 3000;
/** Short fade used by the music button and when returning to the tab. */
const RESUME_FADE_MS = 700;

export interface MusicControlHandle {
  /** Starts the music with a fade-in. Call it directly inside the guest's opening tap. */
  start: () => void;
}

interface MusicControlProps {
  src: string;
  label?: string | null;
  /** Shows the play/pause button (hidden while the opening cover is up). */
  showButton?: boolean;
  /** Try to start on mount, for pages where the cover was already opened. */
  autoPlay?: boolean;
}

/** iOS ignores writes to audio.volume, so the fade needs a Web Audio gain node there. */
function canSetVolume(audio: HTMLAudioElement): boolean {
  const before = audio.volume;
  audio.volume = 0.5;
  const writable = audio.volume === 0.5;
  audio.volume = before;
  return writable;
}

/**
 * Background music. Browsers only allow sound that begins inside a real tap, so
 * this stays mounted behind the cover (preloading) and the cover calls `start()`
 * from its tap handler. If the browser still blocks it, the button remains.
 */
export const MusicControl = forwardRef<MusicControlHandle, MusicControlProps>(function MusicControl(
  { src, label, showButton = true, autoPlay = false },
  ref,
) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const contextRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const fadeFrame = useRef(0);
  const [playing, setPlaying] = useState(false);

  const setLevel = useCallback((level: number) => {
    if (gainRef.current) gainRef.current.gain.value = level;
    else if (audioRef.current) audioRef.current.volume = level;
  }, []);

  const playWithFade = useCallback(
    (duration: number) => {
      const audio = audioRef.current;
      if (!audio) return;

      // Routing a cross-origin file through Web Audio would silence it, so those
      // simply start at full volume on iOS.
      const sameOrigin = new URL(audio.src, window.location.href).origin === window.location.origin;
      if (!gainRef.current && sameOrigin && window.AudioContext && !canSetVolume(audio)) {
        const context = new AudioContext();
        const gain = context.createGain();
        context.createMediaElementSource(audio).connect(gain).connect(context.destination);
        contextRef.current = context;
        gainRef.current = gain;
      }
      void contextRef.current?.resume().catch(() => {});

      cancelAnimationFrame(fadeFrame.current);
      setLevel(0);
      audio
        .play()
        .then(() => {
          cancelAnimationFrame(fadeFrame.current);
          const startedAt = performance.now();
          const step = (now: number) => {
            const progress = Math.min(1, Math.max(0, (now - startedAt) / duration));
            // Squared, because loudness is perceived logarithmically.
            setLevel(progress * progress);
            if (progress < 1) fadeFrame.current = requestAnimationFrame(step);
          };
          fadeFrame.current = requestAnimationFrame(step);
        })
        .catch(() => {
          // Browser blocked it; the guest can start it with the button.
        });
    },
    [setLevel],
  );

  useImperativeHandle(ref, () => ({ start: () => playWithFade(OPENING_FADE_MS) }), [playWithFade]);

  useEffect(() => {
    const audio = audioRef.current;
    if (autoPlay) playWithFade(OPENING_FADE_MS);
    return () => {
      cancelAnimationFrame(fadeFrame.current);
      audio?.pause();
    };
    // Only on mount / track change: autoPlay must not restart a paused track.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  // Pause when the tab is backgrounded/minimized and resume when it comes
  // back, only if it was actually playing (not if the guest had paused it).
  useEffect(() => {
    let wasPlaying = false;
    const handleVisibilityChange = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        if (!audio.paused) {
          wasPlaying = true;
          audio.pause();
        }
      } else if (wasPlaying) {
        wasPlaying = false;
        playWithFade(RESUME_FADE_MS);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [playWithFade]);

  const toggle = () => {
    if (playing) audioRef.current?.pause();
    else playWithFade(RESUME_FADE_MS);
  };

  // The painted designs keep this button beside the picture until the guest scrolls (see collection.css).
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const update = () => setAtTop(window.scrollY < window.innerHeight * 0.35);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="auto"
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {showButton && (
        <motion.button
          aria-label={playing ? `Pause music${label ? ` — ${label}` : ""}` : `Play music${label ? ` — ${label}` : ""}`}
          title={playing ? "Pause background music" : "Play background music"}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.3 }}
          onClick={toggle}
          data-first-screen={atTop || undefined}
          className="invitation-music fixed bottom-4 right-4 z-50 flex items-center justify-center rounded-full bg-black/60 p-3 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-black/75"
        >
          {playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </motion.button>
      )}
    </>
  );
});
