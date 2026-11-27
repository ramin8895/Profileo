import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { useScrollVelocity } from '../lib/motion-hooks';
import { gsap, useGSAP } from '../lib/gsap';
import { endIntro } from '../lib/intro';

/* ------------------------------------------------------------------ */
/*  Magnetic — pulls a control toward the pointer                      */
/* ------------------------------------------------------------------ */

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({ children, strength = 12, className = '' }: MagneticProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const xTo = gsap.quickTo(element, 'x', { duration: 0.45, ease: 'power3' });
      const yTo = gsap.quickTo(element, 'y', { duration: 0.45, ease: 'power3' });

      const handleMove = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        const relX = event.clientX - (rect.left + rect.width / 2);
        const relY = event.clientY - (rect.top + rect.height / 2);
        xTo((relX / (rect.width / 2 || 1)) * strength);
        yTo((relY / (rect.height / 2 || 1)) * strength);
      };

      const reset = () => {
        xTo(0);
        yTo(0);
      };

      element.addEventListener('pointermove', handleMove);
      element.addEventListener('pointerleave', reset);
      return () => {
        element.removeEventListener('pointermove', handleMove);
        element.removeEventListener('pointerleave', reset);
      };
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={`inline-flex ${className}`}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  AuroraField — slow, GPU-only gradient atmosphere                   */
/* ------------------------------------------------------------------ */

interface AuroraFieldProps {
  className?: string;
  intensity?: 'soft' | 'strong';
}

export function AuroraField({ className = '', intensity = 'soft' }: AuroraFieldProps) {
  const strong = intensity === 'strong';
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="aurora-blob aurora-a"
        style={{
          width: '46%',
          height: '70%',
          top: '-18%',
          insetInlineEnd: '-6%',
          background: strong
            ? 'radial-gradient(circle, rgba(255,158,109,0.30), transparent 66%)'
            : 'radial-gradient(circle, rgba(255,158,109,0.18), transparent 66%)',
        }}
      />
      <div
        className="aurora-blob aurora-b"
        style={{
          width: '38%',
          height: '58%',
          bottom: '-24%',
          insetInlineStart: '-8%',
          background: strong
            ? 'radial-gradient(circle, rgba(59,130,246,0.18), transparent 68%)'
            : 'radial-gradient(circle, rgba(59,130,246,0.10), transparent 68%)',
        }}
      />
      <div
        className="aurora-blob aurora-a"
        style={{
          width: '30%',
          height: '44%',
          top: '34%',
          insetInlineStart: '38%',
          animationDelay: '-7s',
          background: 'radial-gradient(circle, rgba(245,158,11,0.12), transparent 70%)',
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  GrainOverlay                                                       */
/* ------------------------------------------------------------------ */

export function GrainOverlay() {
  return <div aria-hidden="true" className="grain-overlay" />;
}

/* ------------------------------------------------------------------ */
/*  CustomCursor — dot + lagging ring, fine pointers only              */
/* ------------------------------------------------------------------ */

export function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(dotY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const interactiveSelector = 'a, button, summary, [role="button"], [data-cursor="grow"]';

    const onMove = (event: PointerEvent) => {
      dotX.set(event.clientX);
      dotY.set(event.clientY);
      setVisible(true);
      const target = event.target as Element | null;
      setHovering(Boolean(target?.closest(interactiveSelector)));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, [dotX, dotY, reduce]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true">
      <motion.div
        className="cursor-layer"
        style={{ x: dotX, y: dotY, opacity: visible ? 1 : 0 }}
      >
        <motion.span
          className="block h-[5px] w-[5px] rounded-full bg-white"
          style={{ translateX: '-50%', translateY: '-50%' }}
          animate={{ scale: pressed ? 0.4 : 1 }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>

      <motion.div
        className="cursor-layer"
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
      >
        <motion.span
          className="block rounded-full border border-white"
          style={{ translateX: '-50%', translateY: '-50%' }}
          animate={{
            width: hovering ? 46 : 26,
            height: hovering ? 46 : 26,
            opacity: hovering ? 1 : 0.55,
            scale: pressed ? 0.85 : 1,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        />
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PageIntro — one elegant curtain per session                        */
/* ------------------------------------------------------------------ */

export function PageIntro() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      endIntro();
      return;
    }
    try {
      if (window.sessionStorage.getItem('portfolio_intro') === '1') {
        endIntro();
        return;
      }
      window.sessionStorage.setItem('portfolio_intro', '1');
    } catch {
      endIntro();
      return;
    }
    setShow(true);
    const timer = window.setTimeout(() => {
      setShow(false);
      endIntro();
    }, 1150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="page-intro"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0D0F10]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.1 } }}
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <span className="font-editorial text-4xl font-semibold text-[#F4F1EA]">
              r<span className="text-[#FF9E6D]">.</span>
            </span>
            <span className="relative block h-px w-32 overflow-hidden bg-white/10">
              <motion.span
                className="absolute inset-y-0 start-0 bg-[#FF9E6D]"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface VelocityMarqueeProps {
  children: ReactNode;
  baseSpeed?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Infinite marquee whose speed and direction react to scroll momentum.
 * Falls back to a static row when motion is reduced.
 */
export function VelocityMarquee({
  children,
  baseSpeed = 42,
  className = '',
  style,
}: VelocityMarqueeProps) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const velocity = useScrollVelocity();
  const [halfWidth, setHalfWidth] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = trackRef.current;
    if (!node) return;
    const measure = () => setHalfWidth(node.scrollWidth / 2);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduce || paused || halfWidth === 0) return;
    const momentum = Math.min(Math.abs(velocity.get()) * 0.06, 320);
    const direction = velocity.get() < -40 ? 1 : -1;
    let next = x.get() + direction * (baseSpeed + momentum) * (delta / 1000);
    if (next <= -halfWidth) next += halfWidth;
    if (next > 0) next -= halfWidth;
    x.set(next);
  });

  if (reduce) {
    return (
      <div className={`overflow-hidden ${className}`} style={style}>
        <div className="flex w-max items-center">{children}</div>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden ${className}`}
      style={style}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <motion.div ref={trackRef} style={{ x }} className="flex w-max items-center">
        {children}
      </motion.div>
    </div>
  );
}
