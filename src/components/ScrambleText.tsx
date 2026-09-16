import { useEffect, useRef, useState } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';

const CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><';

const FRAME_MS = 25;
/** Frames spent per character before it settles. */
const FRAMES_PER_CHAR = 4;

const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

interface ScrambleTextProps {
  text: string;
  isHovered: boolean;
  className?: string;
}

/**
 * Hover-driven scramble for controls: the label dissolves and re-resolves
 * left to right. Leaving the control restores it immediately.
 */
export default function ScrambleText({ text, isHovered, className }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const intervalRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isHovered || reducedMotion) {
      setDisplay(text);
      return;
    }

    let frame = 0;

    intervalRef.current = window.setInterval(() => {
      const revealed = frame / FRAMES_PER_CHAR;

      if (revealed >= text.length) {
        setDisplay(text);
        if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
        intervalRef.current = null;
        return;
      }

      let out = '';
      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') out += ' ';
        else if (i < revealed) out += text[i];
        else out += randomChar();
      }
      setDisplay(out);
      frame++;
    }, FRAME_MS);

    return () => {
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [isHovered, text, reducedMotion]);

  return <span className={className}>{display}</span>;
}
