/**
 * Footage brightness swings frame to frame, so text laid over it cannot rely on
 * the clip for its ground. Each variant darkens only where that section's
 * content actually sits, leaving the rest of the frame at full strength.
 */
const GRADIENTS = {
  /** Content sits along the bottom edge. */
  bottom:
    'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.60) 22%, rgba(0,0,0,0.18) 48%, transparent 72%)',
  /** Content is centred in the frame; band widened to hold the subtitle-to-labels span at any viewport. */
  even: 'linear-gradient(to bottom, rgba(0,0,0,0.30) 0%, rgba(0,0,0,0.76) 18%, rgba(0,0,0,0.76) 82%, rgba(0,0,0,0.30) 100%)',
  /** Content is banked against the top and bottom edges. */
  edges:
    'linear-gradient(to bottom, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.25) 32%, transparent 48%, rgba(0,0,0,0.30) 68%, rgba(0,0,0,0.82) 100%)',
} as const;

interface ScrimProps {
  variant: keyof typeof GRADIENTS;
  className?: string;
}

export default function Scrim({ variant, className = '' }: ScrimProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ background: GRADIENTS[variant] }}
    />
  );
}
