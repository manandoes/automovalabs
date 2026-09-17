import { useRef } from 'react';
import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from 'framer-motion';
import BackgroundVideo from '../components/BackgroundVideo';
import Scrim from '../components/Scrim';
import useReducedMotion from '../hooks/useReducedMotion';
import { VIDEOS } from '../videos';

const BUILD_ITEMS = [
  'AI AUTOMATIONS',
  'DIGITAL PRODUCTS',
  'WEB EXPERIENCES',
  'SAAS SYSTEMS',
];

export default function Cinematic() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Heavily damped: the paragraph lags the scroll like mass on a rail.
  const smooth = useSpring(scrollYProgress, { stiffness: 15, damping: 32, mass: 1.8 });

  const yScaleValue = useTransform(smooth, [0, 1], [60, -120]);
  const scrollOpacity = useTransform(smooth, [0.1, 0.2], [0, 1]);
  const scrollTransform = useMotionTemplate`rotateX(24deg) translateY(${yScaleValue}px) translateZ(15px)`;

  // useTransform/useMotionTemplate read scroll directly and sit outside
  // MotionConfig's reducedMotion="user" handling, so the flatten is manual:
  // the tilt and scroll-linked reveal drop out, the paragraph is just there.
  const transform = reducedMotion ? 'none' : scrollTransform;
  const opacity = reducedMotion ? 1 : scrollOpacity;

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative h-screen h-[100dvh] w-full overflow-hidden bg-black"
    >
      <BackgroundVideo src={VIDEOS.cinematic} poster="/posters/cinematic.jpg" />
      <Scrim variant="even" />

      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[180px]"
        style={{ background: 'linear-gradient(to bottom, #010103, transparent)' }}
      />

      <div
        className="relative z-20 flex h-full items-center justify-center"
        style={{ perspective: '400px' }}
      >
        <motion.div
          style={{
            transform,
            opacity,
            transformStyle: 'preserve-3d',
            textShadow: '0 2px 20px rgba(0,0,0,0.55)',
          }}
          className="max-w-4xl select-none px-6 text-center sm:px-12"
        >
          <p className="mb-6 font-sans text-[15px] font-normal uppercase tracking-[0.2em] text-white/45 sm:mb-8 sm:text-[16px]">
            WE BUILD
          </p>
          <ul className="flex flex-col gap-3 sm:gap-4">
            {BUILD_ITEMS.map((item) => (
              <li
                key={item}
                className="font-sans text-[28px] font-light leading-[1.1] tracking-[-0.02em] text-white sm:text-[38px] md:text-[46px] lg:text-[52px]"
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
