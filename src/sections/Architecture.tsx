import { motion } from 'framer-motion';
import { Instagram, Linkedin, X } from 'lucide-react';

const SOCIALS = [
  { label: 'Instagram', Icon: Instagram, href: 'https://www.instagram.com/m.ana._n/' },
  { label: 'LinkedIn', Icon: Linkedin, href: 'https://www.linkedin.com/in/manandoes/' },
  { label: 'X', Icon: X, href: 'https://x.com/manandoes' },
];

export default function Architecture() {
  return (
    <section className="relative min-h-screen w-full bg-black">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0 }}
        >
          <p className="mb-8 text-[13px] uppercase tracking-[0.2em] text-white/40 sm:text-[14px]">
            Founder
          </p>

          <h2 className="mb-10 text-[clamp(28px,6vw,56px)] font-light leading-[1.15] tracking-[-0.02em] text-white">
            One mind. <br/> Every system.
          </h2>

          <p className="mx-auto max-w-xl text-[15px] leading-relaxed text-white/45 sm:text-[17px]">
            Built independently. <br/> Designed with intent. <br/>Shipped end to end. <br/> -Manan Aggarwal
          </p>
        </motion.div>

        <motion.ol
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mt-20 flex flex-row items-center justify-center gap-4"
        >
          {SOCIALS.map(({ label, Icon, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/25 hover:text-white"
              >
                <Icon size={20} strokeWidth={1.5} />
              </a>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
