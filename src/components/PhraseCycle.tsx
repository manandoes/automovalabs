import { useEffect, useRef, useState } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';

const CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~|}{[]:;?><';

const FRAME_MS = 25;
const REVEAL_RATE = 0.5;
const NOISE_LEAD = 3;
const HOLD_MS = 2200;

const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

type Lines = [string, string, string, string];

interface Phrase {
  lines: Lines;
}

interface PhraseCycleProps {
  phrases: Phrase[];
  /** Milliseconds to hold after `triggered` before the first phrase resolves. */
  delay: number;
  triggered: boolean;
}

/** Scrambles one line out of noise, left to right, same math as ScrambleIn. */
const resolveLine = (text: string, revealed: number) => {
  let out = '';
  for (let i = 0; i < text.length; i++) {
    if (text[i] === ' ') out += ' ';
    else if (i < revealed) out += text[i];
    else if (i < revealed + NOISE_LEAD) out += randomChar();
  }
  return out;
};

// Lines 1 & 3 ("we are" / "we cook") read as connective tissue, so they sit
// smaller and grayer; lines 2 & 4 carry the actual claim, so they're larger
// and full white.
const SMALL_LINE = 'block text-[clamp(16px,3.4vw,28px)] font-light leading-tight text-white/45';
const BIG_LINE =
  'block text-[clamp(34px,8.6vw,84px)] font-light leading-[0.95] tracking-[-0.03em] text-white';

/**
 * Loops through a list of four-line phrases, each resolving out of scramble
 * noise and holding before the next one takes its place.
 */
export default function PhraseCycle({ phrases, delay, triggered }: PhraseCycleProps) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState<Lines | null>(null);
  const timers = useRef<number[]>([]);
  const hasStarted = useRef(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!triggered) return;

    if (reducedMotion) {
      const holdTimer = window.setInterval(() => {
        setIndex((i) => (i + 1) % phrases.length);
      }, HOLD_MS + 1000);
      setDisplay(phrases[0].lines);
      timers.current.push(holdTimer);
      return () => timers.current.forEach(window.clearInterval);
    }

    const clearAll = () => {
      timers.current.forEach(window.clearInterval);
      timers.current.forEach(window.clearTimeout);
      timers.current = [];
    };

    const resolveIn = (phrase: Phrase, onDone: () => void) => {
      let frame = 0;
      const interval = window.setInterval(() => {
        const revealed = frame * REVEAL_RATE;
        const resolved = phrase.lines.map((line) =>
          revealed >= line.length ? line : resolveLine(line, revealed),
        ) as Lines;

        setDisplay(resolved);

        if (phrase.lines.every((line) => revealed >= line.length)) {
          window.clearInterval(interval);
          onDone();
        }
        frame++;
      }, FRAME_MS);
      timers.current.push(interval);
    };

    const runPhrase = (i: number) => {
      resolveIn(phrases[i], () => {
        const holdTimer = window.setTimeout(() => {
          setIndex((prev) => (prev + 1) % phrases.length);
        }, HOLD_MS);
        timers.current.push(holdTimer);
      });
    };

    if (!hasStarted.current) {
      hasStarted.current = true;
      const startTimer = window.setTimeout(() => runPhrase(index), delay);
      timers.current.push(startTimer);
    } else {
      runPhrase(index);
    }

    return clearAll;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggered, index, reducedMotion]);

  if (display === null) return <>&nbsp;</>;

  return (
    <>
      <span className={SMALL_LINE}>{display[0]}</span>
      <span className={BIG_LINE}>{display[1]}</span>
      <span className={SMALL_LINE}>{display[2]}</span>
      <span className={BIG_LINE}>{display[3]}</span>
    </>
  );
}
