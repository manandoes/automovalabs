import { useEffect, useRef } from 'react';
import { useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import useReducedMotion from './useReducedMotion';

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/** Fraction of the hero's scroll distance over which the turn completes. */
const TURN_SCROLL_FRACTION = 0.35;

/**
 * Drives a paused video from scroll position through `sectionRef`: scrolling
 * down turns the character's head toward the frames later in the clip
 * (the opposite side from its resting pose at frame zero).
 */
export default function useScrollScrubbedVideo(
  sectionRef: React.RefObject<HTMLElement | null>,
) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Full turn completes within the first fifth of the hero's scroll, not the whole section.
  const turnProgress = useTransform(scrollYProgress, [0, TURN_SCROLL_FRACTION], [0, 1], {
    clamp: true,
  });
  // Weighted, critically-damped spring: eases through frames like a real head
  // turning under momentum, rather than snapping straight to the scroll input.
  const smooth = useSpring(turnProgress, { stiffness: 45, damping: 18, mass: 1.4 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onLoadedMetadata = () => {
      video.pause();
      video.currentTime = 0;
    };

    video.pause();
    if (video.readyState >= 1) onLoadedMetadata();
    video.addEventListener('loadedmetadata', onLoadedMetadata);
    return () => video.removeEventListener('loadedmetadata', onLoadedMetadata);
  }, []);

  useMotionValueEvent(smooth, 'change', (progress) => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    const { duration } = video;
    if (!Number.isFinite(duration) || duration <= 0) return;

    video.currentTime = clamp(progress * duration, 0, duration - 0.05);
  });

  return { videoRef };
}
