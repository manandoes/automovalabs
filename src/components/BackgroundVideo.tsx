import { useEffect, useRef } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';

interface BackgroundVideoProps {
  src: string;
  poster?: string;
  /** `auto` decodes eagerly (the hero, first on screen); below-fold sections default to `metadata`. */
  preload?: 'auto' | 'metadata';
  className?: string;
}

/** Decorative full-bleed footage. The only source of light on the page. */
export default function BackgroundVideo({
  src,
  poster,
  preload = 'metadata',
  className = '',
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  // A reduced-motion visitor gets the poster frame, not a looping clip.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) video.pause();
    else video.play().catch(() => {});
  }, [reducedMotion]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay={!reducedMotion}
      muted
      loop
      playsInline
      preload={preload}
      aria-hidden="true"
      tabIndex={-1}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}
