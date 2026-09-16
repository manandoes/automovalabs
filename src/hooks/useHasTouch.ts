import { useEffect, useState } from 'react';

const QUERY = '(pointer: coarse)';

/** True on a touch-primary device — where the mouse-scrub interaction has no mouse to run on. */
export default function useHasTouch(): boolean {
  const [hasTouch, setHasTouch] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(QUERY).matches,
  );

  useEffect(() => {
    const mql = window.matchMedia(QUERY);
    const onChange = () => setHasTouch(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return hasTouch;
}
