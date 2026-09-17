import { motion } from 'framer-motion';
import BackgroundVideo from '../components/BackgroundVideo';
import Scrim from '../components/Scrim';
import { VIDEOS } from '../videos';

const METRICS = [
  { value: 'Chatwise', label: 'WhatsApp, powered by AI.' },
  { value: 'Workpulse', label: 'One system for people and projects.' },
];

export default function Metrics() {
  return (
    <section id="products" className="relative min-h-screen w-full overflow-hidden bg-black">
      <BackgroundVideo src={VIDEOS.metrics} poster="/posters/metrics.jpg" />
      <Scrim variant="even" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 pb-32 pt-32">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2 }}
          className="mb-20 text-center text-[18px] uppercase tracking-[0.2em] text-white/40 [text-shadow:0_1px_12px_rgba(0,0,0,0.9)] sm:text-[14px]"
        >
          Our Upcoming Products
        </motion.p>

        <dl className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-12">
          {METRICS.map(({ value, label }, index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="text-center"
            >
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block text-[clamp(32px,6vw,64px)] font-light leading-none tracking-[-0.03em] text-white">
                  {value}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-4 block text-[13px] tracking-wide text-white/40 [text-shadow:0_1px_10px_rgba(0,0,0,0.9)] sm:text-[15px]"
                >
                  {label}
                </span>
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
