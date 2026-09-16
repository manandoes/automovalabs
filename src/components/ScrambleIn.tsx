import { useEffect, useRef, useState } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';

const CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><';

const FRAME_MS = 25;
/** Characters resolved per frame. */
const REVEAL_RATE = 0.5;
/** How far past the reveal cursor the noise runs before the line goes empty. */
const NOISE_LEAD = 3;

const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

interface ScrambleInProps {
  text: string;
  /** Milliseconds to hold after `triggered` before the line starts resolving. */
  delay: number;
  triggered: boolean;
}

/**
 * Entrance reveal: the line resolves left to right out of noise, which is the
 * product's own filtering operation performed on the page's type.
 */
export default function ScrambleIn({ text, delay, triggered }: ScrambleInProps) {
  const [display, setDisplay] = useState<string | null>(null);
  const intervalRef = useRef<number | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!triggered) return;

    // The resolve-out-of-noise effect is decorative; a reduced-motion visitor
    // gets the line immediately instead of watching it settle.
    if (reducedMotion) {
      setDisplay(text);
      return;
    }

    const startTimer = window.setTimeout(() => {
      let frame = 0;

      intervalRef.current = window.setInterval(() => {
        const revealed = frame * REVEAL_RATE;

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
          else if (i < revealed + NOISE_LEAD) out += randomChar();
        }
        setDisplay(out);
        frame++;
      }, FRAME_MS);
    }, delay);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [triggered, text, delay, reducedMotion]);

  // Hold the line's box before it is triggered so nothing reflows on entrance.
  if (display === null) return <>&nbsp;</>;

  return <>{display}</>;
}
