import { useRef } from 'react';
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap';
import { whenIntroDone } from '../lib/intro';

interface GsapTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  /** Play on mount instead of on scroll. */
  immediate?: boolean;
  delay?: number;
  stagger?: number;
}

export function GsapText({
  text,
  className = '',
  as = 'span',
  immediate = false,
  delay = 0,
  stagger = 0.045,
}: GsapTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const Tag = as as 'span';
  const lines = text.split('\n');

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const words = ref.current?.querySelectorAll('[data-gsap-word]');
        if (!words || words.length === 0) return;

        const tween = gsap.from(words, {
          yPercent: 118,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger,
          delay,
          scrollTrigger: immediate
            ? undefined
            : { trigger: ref.current, start: 'top 92%', once: true },
        });

        if (immediate) {
          tween.pause();
          return whenIntroDone(() => tween.play());
        }
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as never} className={className}>
      {lines.map((line, lineIndex) => (
        <span key={`line-${lineIndex}`} className="block">
          {line
            .split(/(\s+)/)
            .filter((part) => part.length > 0)
            .map((part, partIndex) =>
              /^\s+$/.test(part) ? (
                <span key={`space-${partIndex}`}> </span>
              ) : (
                <span key={`word-${partIndex}`} className="text-mask">
                  <span data-gsap-word className="inline-block">
                    {part}
                  </span>
                </span>
              ),
            )}
        </span>
      ))}
    </Tag>
  );
}
