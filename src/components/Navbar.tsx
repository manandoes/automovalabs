import { useState } from 'react';
import { motion } from 'framer-motion';
import ScrambleText from './ScrambleText';

const NAV_LINKS = [
  { label: 'Services', onClick: () => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' }) },
  { label: 'Products', onClick: () => window.scrollTo({ top: window.innerHeight * 2, behavior: 'smooth' }) },
  {
    label: 'Contact',
    onClick: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }),
  },
] as const;

interface NavbarProps {
  entranceComplete: boolean;
}

export default function Navbar({ entranceComplete }: NavbarProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  const navLink = (label: string, onClick: () => void, mobile: boolean) => (
    <button
      key={label}
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(label)}
      onMouseLeave={() => setHovered(null)}
      aria-label={label}
      className={`whitespace-nowrap font-normal text-white/85 transition-colors hover:text-white ${
        mobile ? 'text-[12px]' : 'text-[15px]'
      }`}
    >
      <ScrambleText text={label} isHovered={hovered === label} />
    </button>
  );

  const logo = (mobile: boolean) => (
    <a
      href="#top"
      className={`flex flex-shrink-0 items-center justify-center ${
        mobile ? 'h-8 w-8' : 'h-11 w-11'
      }`}
    >
      <img
        src="/logo-white.png"
        alt="Automova Labs"
        className="h-full w-full object-contain"
      />
    </a>
  );

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: entranceComplete ? 1 : 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 h-20"
    >
      {/* Desktop */}
      <nav className="mx-auto hidden h-full items-center justify-between px-4 sm:flex sm:px-6 md:px-8">
        {logo(false)}

        <div className="flex items-center gap-8">
          {NAV_LINKS.map(({ label, onClick }) => navLink(label, onClick, false))}
        </div>
      </nav>

      {/* Mobile */}
      <nav className="flex h-full items-center justify-between px-4 sm:hidden">
        {logo(true)}

        <div className="flex items-center gap-4">
          {NAV_LINKS.map(({ label, onClick }) => navLink(label, onClick, true))}
        </div>
      </nav>
    </motion.header>
  );
}
