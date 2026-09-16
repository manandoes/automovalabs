import { useRef } from 'react';
import { motion } from 'framer-motion';
import PhraseCycle from '../components/PhraseCycle';
import ScrambleIn from '../components/ScrambleIn';
import Scrim from '../components/Scrim';
import useScrollScrubbedVideo from '../hooks/useScrollScrubbedVideo';
import { VIDEOS } from '../videos';

const PHRASES = [
  { lines: ['we are', 'Wizards', 'we cook', 'Automations'] as [string, string, string, string] },
  { lines: ['we are', 'Chefs', 'we cook', 'Websites'] as [string, string, string, string] },
  { lines: ['we are', 'Architects', 'we build', 'Systems'] as [string, string, string, string] },
  { lines: ['we are', 'Automova', 'we build', 'What Works'] as [string, string, string, string] },
];

interface HeroProps {
  entranceComplete: boolean;
}

export default function Hero({ entranceComplete }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { videoRef } = useScrollScrubbedVideo(sectionRef);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-screen h-[100dvh] w-full overflow-hidden bg-black"
    >
      {/* Paused at frame zero; scrolling down turns the head toward the opposite side. */}
      <video
        ref={videoRef}
        src={VIDEOS.hero}
        poster="/posters/hero.jpg"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <Scrim variant="bottom" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 w-full select-none whitespace-nowrap text-center uppercase opacity-[0.10]"
        style={{
          transform: 'translate(-50%, calc(-50% - 20px)) scaleY(0.7)',
          fontFamily: '"Anton SC", sans-serif',
          fontSize: 'clamp(80px, 19vw, 340px)',
          letterSpacing: '-4px',
          lineHeight: 1,
          background: 'radial-gradient(circle, rgba(142,127,148,0) 0%, #8E7F94 70%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}
      >
        AUTOMOVA
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: entranceComplete ? 1 : 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex h-full flex-col px-4 pb-8 pt-20 sm:px-6 sm:pb-12 sm:pt-24 md:px-8"
      >
        <div className="flex-1" />

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h1 aria-label="We are Automova. We build what works.">
            <span aria-hidden="true">
              <PhraseCycle phrases={PHRASES} delay={200} triggered={entranceComplete} />
            </span>
          </h1>

          <motion.a
            href="mailto:automoralab@gmail.com"
            whileHover={{ scale: 1.03, backgroundColor: '#e2e2e6' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className="flex w-fit flex-shrink-0 items-center justify-center rounded-full bg-white px-8 py-4 text-[14px] font-medium uppercase tracking-[0.12em] text-black sm:text-[15px]"
            aria-label="Let's Cook — email automoralab@gmail.com"
          >
            <span aria-hidden="true">
              <ScrambleIn text="Let's Cook" delay={700} triggered={entranceComplete} />
            </span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
