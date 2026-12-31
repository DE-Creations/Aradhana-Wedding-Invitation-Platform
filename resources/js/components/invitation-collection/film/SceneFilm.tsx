import { useEffect, useRef, useState } from "react";

/** The painted scene in gentle motion. It appears over the still painting only once it is really playing. */
export function SceneFilm({ film, start }: { film: string; start: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!start || !player || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Rest while out of view, to save the phone's battery. If a phone refuses to play, the painting stays.
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) player.play().catch(() => {});
      else player.pause();
    });
    watcher.observe(player);
    return () => watcher.disconnect();
  }, [start]);

  return (
    <video
      ref={video}
      src={film}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      className={playing ? "is-playing" : ""}
    />
  );
}
