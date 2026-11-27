import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { useInView } from 'motion/react';

/* ------------------------------------------------------------------ */
/*  SpotlightCard — pointer-following glow on a card surface           */
/* ------------------------------------------------------------------ */

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Marks the card for the site-wide GSAP scroll reveal. */
  reveal?: boolean;
}

export function SpotlightCard({ children, className = '', reveal = false }: SpotlightCardProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCoords({ x: event.clientX - rect.left, y: event.clientY - rect.top, active: true });
  };

  return (
    <div
      data-reveal={reveal ? '' : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, var(--accent-glow), transparent 68%)`,
        }}
      />
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CountUpNumber                                                      */
/* ------------------------------------------------------------------ */

interface CountUpNumberProps {
  target: number;
  padZero?: boolean;
}

export function CountUpNumber({ target, padZero = false }: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const startVal = target > 100 ? target - 12 : 0;
    const duration = 700;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startVal + (target - startVal) * eased));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  const formatted = padZero && display < 10 ? `0${display}` : String(display);
  return <span ref={ref}>{formatted}</span>;
}
