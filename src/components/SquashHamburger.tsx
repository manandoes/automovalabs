import { motion } from 'framer-motion';

const SPRING = { type: 'spring' as const, stiffness: 300, damping: 20 };

interface SquashHamburgerProps {
  isOpen: boolean;
  mobile?: boolean;
}

/**
 * Three rules that squash into a cross: the outer bars rotate onto the centre
 * line while the middle one collapses out of the way.
 */
export default function SquashHamburger({ isOpen, mobile = false }: SquashHamburgerProps) {
  const width = mobile ? 15 : 18;
  const height = mobile ? 10 : 12;
  const bar = mobile ? 1.2 : 1.5;

  const centre = (height - bar) / 2;
  const bottom = height - bar;

  const barStyle = {
    position: 'absolute' as const,
    left: 0,
    width,
    height: bar,
    backgroundColor: '#fff',
    borderRadius: bar,
  };

  return (
    <span style={{ position: 'relative', width, height, display: 'block' }} aria-hidden="true">
      <motion.span
        style={{ ...barStyle, top: 0 }}
        animate={isOpen ? { y: centre, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={SPRING}
      />
      <motion.span
        style={{ ...barStyle, top: centre }}
        animate={isOpen ? { opacity: 0, scaleX: 0.2 } : { opacity: 1, scaleX: 1 }}
        transition={SPRING}
      />
      <motion.span
        style={{ ...barStyle, top: bottom }}
        animate={isOpen ? { y: -centre, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={SPRING}
      />
    </span>
  );
}
