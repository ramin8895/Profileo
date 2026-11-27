import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../lib/gsap';

/**
 * Site-wide scroll orchestration:
 * - `[data-reveal]` elements fade/rise in once, batched per viewport entry
 * - `[data-parallax="40"]` elements drift on scroll (scrubbed)
 * - `[data-rail]` draws a vertical progress line (scrubbed)
 */
export function ScrollFX() {
  useGSAP(() => {
    const media = gsap.matchMedia();

    media.add(MOTION_OK, () => {
      const revealTargets = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      if (revealTargets.length > 0) {
        gsap.set(revealTargets, { opacity: 0, y: 24 });
        ScrollTrigger.batch(revealTargets, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.07,
              overwrite: true,
            }),
        });
      }

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((element) => {
        const depth = Number(element.dataset.parallax ?? 40);
        gsap.fromTo(
          element,
          { y: depth },
          {
            y: -depth,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-rail]').forEach((element) => {
        gsap.fromTo(
          element,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: element.parentElement ?? element,
              start: 'top 78%',
              end: 'bottom 62%',
              scrub: 0.4,
            },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => undefined);
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return null;
}
