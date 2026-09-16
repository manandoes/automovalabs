import { useState } from 'react';
import { motion } from 'framer-motion';

const FIELD =
  'w-full border-b border-white/10 bg-transparent py-3 text-[15px] text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none';

export default function RequestForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [problem, setProblem] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const subject = encodeURIComponent('New project inquiry');
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nMobile: ${mobile}\n\nProblem:\n${problem}`
    );

    window.location.href = `mailto:automoralab@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative min-h-screen w-full bg-black">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.0 }}
          className="text-center"
        >
          <p className="mb-8 text-[13px] uppercase tracking-[0.2em] text-white/40 sm:text-[14px]">
            Get In Touch
          </p>

          <h2 className="mb-10 text-[clamp(28px,6vw,56px)] font-light leading-[1.15] tracking-[-0.02em] text-white">
            Got an idea?
            <br />
            Let&apos;s build it.
          </h2>

          <p className="mx-auto max-w-xl text-[15px] leading-relaxed text-white/45 sm:text-[17px]">
            Tell us what you&apos;re stuck on. We&apos;ll get back to you.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="mt-16 flex flex-col gap-8"
        >
          <input
            type="text"
            required
            placeholder="Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={FIELD}
          />
          <input
            type="email"
            required
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={FIELD}
          />
          <input
            type="tel"
            required
            placeholder="Mobile Number"
            value={mobile}
            onChange={(event) => setMobile(event.target.value)}
            className={FIELD}
          />
          <textarea
            required
            rows={4}
            placeholder="What problem are you trying to solve?"
            value={problem}
            onChange={(event) => setProblem(event.target.value)}
            className={`${FIELD} resize-none`}
          />

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03, backgroundColor: '#e2e2e6' }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className="mt-4 h-12 self-center rounded-full bg-white px-8 text-[15px] text-black"
          >
            Send It
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
