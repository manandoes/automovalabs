import { useEffect, useRef, useState } from 'react';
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
  const [isNearViewport, setIsNearViewport] = useState(false);

  // Below-fold clips don't fetch until they're within reach of the viewport,
  // so a page load doesn't compete for bandwidth downloading four videos at once.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // A reduced-motion visitor gets the poster frame, not a looping clip.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isNearViewport) return;
    if (reducedMotion) video.pause();
    else video.play().catch(() => {});
  }, [reducedMotion, isNearViewport]);

  return (
    <video
      ref={videoRef}
      src={isNearViewport ? src : undefined}
      poster={poster}
      autoPlay={!reducedMotion && isNearViewport}
      muted
      loop
      playsInline
      preload={isNearViewport ? preload : 'none'}
      aria-hidden="true"
      tabIndex={-1}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}
