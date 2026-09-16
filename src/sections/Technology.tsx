import { motion } from 'framer-motion';
import BackgroundVideo from '../components/BackgroundVideo';
import Scrim from '../components/Scrim';
import { VIDEOS } from '../videos';

const CAPABILITIES = [
  {
    title: '01 Understand',
    description: 'We find what matters.',
    desc: 'Goals, gaps, and what needs to work.',
  },
  {
    title: '02 Design',
    description: 'We shape the solution.',
    desc: 'Clear flows. Thoughtful systems. Zero guesswork.',

  },
  {
    title: '03 Build',
    description: 'We turn ideas into products.',
    desc: 'Websites, agents, and systems built to last.',

  },
  {
    title: '04 Optimize',
    description: 'We make it better.',
    desc: 'Faster, sharper, more reliable.',

  },
  {
    title: '05 Scale',
    description: 'Built to grow.',
    desc: 'Never to outgrow.',

  },
];

export default function Technology() {
  return (
    <section className="relative h-screen h-[100dvh] w-full overflow-hidden bg-black">
      <BackgroundVideo src={VIDEOS.technology} poster="/posters/technology.jpg" />
      <Scrim variant="edges" />

      <div className="relative z-10 flex h-full flex-col px-8 py-12 sm:px-12 sm:py-16 md:px-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.0 }}
            className="text-[clamp(36px,8vw,72px)] font-light leading-[0.95] tracking-[-0.03em] text-white"
          >
            Our
            <br />
            Process
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.0, delay: 0.2 }}
            className="max-w-xs text-[13px] leading-relaxed text-white/50 sm:text-[15px] md:pt-2 md:text-right mb-5"
          >
            Every project moves through the same five stages no shortcuts, no guesswork, just a
            system that ships.
          </motion.p>
        </div>

        <div className="flex-1" />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.0, delay: 0.3 }}
          className="grid grid-cols-2 gap-8 md:grid-cols-5 md:gap-6"
        >
          {CAPABILITIES.map(({ title, description, desc }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
            >
              <h3 className="mb-2 text-[14px] font-normal text-white sm:text-[16px]">{title}</h3>
              <p className="text-[12px] leading-relaxed text-white/40 sm:text-[14px]">
                {description}
              </p>
              <p className="text-[12px] leading-relaxed text-white/40 sm:text-[14px]">
                {desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
