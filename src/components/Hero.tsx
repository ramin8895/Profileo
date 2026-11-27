import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Check, Copy, Download, Globe2, Mail, Moon, Sun } from 'lucide-react';
import { copy, docs, locales, profile, type Locale } from '../data/content';
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap';
import { whenIntroDone } from '../lib/intro';
import { GsapText } from './GsapText';
import { CountUpNumber, SpotlightCard } from './Reveal';
import { AuroraField, Magnetic } from './motion-primitives';

interface HeroProps {
  lang: Locale;
  onChangeLang: (lang: Locale) => void;
  theme: 'dark' | 'light';
  onToggleTheme: (point?: { x: number; y: number }) => void;
}

const LOCALE_LABELS: Record<Locale, string> = {
  fa: 'فارسی',
  en: 'English',
  ja: '日本語',
};

export function Hero({ lang, onChangeLang, theme, onToggleTheme }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        const timeline = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
        timeline
          .from('[data-hero="util"]', { y: 8, opacity: 0, duration: 0.5 })
          .from('[data-hero="greeting"]', { y: 10, opacity: 0, duration: 0.5 }, '-=0.2')
          .from('[data-hero="intro"]', { y: 12, opacity: 0, duration: 0.6 }, '-=0.35')
          .from('[data-hero="cta"]', { y: 12, opacity: 0, duration: 0.6 }, '-=0.4')
          .from('[data-hero="links"]', { y: 8, opacity: 0, duration: 0.5 }, '-=0.4')
          .from('[data-hero="card"]', { y: 18, opacity: 0, duration: 0.7 }, '-=0.6')
          .from(
            '[data-hero="stat"]',
            { y: 14, opacity: 0, duration: 0.5, stagger: 0.06 },
            '-=0.5',
          );

        gsap.to('[data-hero="cardInner"]', {
          y: 64,
          opacity: 0.45,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });

        return whenIntroDone(() => timeline.play());
      });
    },
    { scope: sectionRef },
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const facts: Array<{ label: string; value: string; ltr?: boolean }> = [
    { label: copy.cardRole[lang], value: copy.cardRoleV[lang] },
    { label: copy.cardStack[lang], value: 'React, Next.js, TypeScript', ltr: true },
    { label: copy.cardBase[lang], value: copy.cardBaseV[lang] },
    { label: copy.cardLang[lang], value: copy.cardLangV[lang] },
    { label: copy.cardOpen[lang], value: copy.cardOpenV[lang] },
  ];

  const stats = [
    { target: 2023, padZero: false, suffix: '↗', label: copy.stat1[lang] },
    { target: 2, padZero: true, suffix: '+', label: copy.stat2[lang] },
    { target: 9, padZero: true, suffix: '', label: copy.stat3[lang] },
    { target: 2, padZero: true, suffix: '', label: copy.stat4[lang] },
  ];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden border-b border-[var(--border)]"
    >
      <AuroraField />
      <div aria-hidden="true" className="grid-dots pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_55%,var(--bg)_100%)]"
      />

      <div className="wrap relative flex flex-col pb-12 pt-6 lg:min-h-[calc(100svh-4.5rem)] lg:justify-center lg:pb-16 lg:pt-10">
        {/* Status + controls */}
        <div data-hero="util" className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[11px] font-medium text-[var(--muted)]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="live-dot absolute inset-0 rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            {copy.eyebrow[lang]}
          </p>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={lang === 'fa' ? 'انتخاب زبان' : lang === 'ja' ? '言語選択' : 'Language selector'}
              className="segmented"
            >
              <Globe2 className="mx-1.5 h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
              {locales.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => onChangeLang(l)}
                  aria-pressed={lang === l}
                  data-active={lang === l}
                  className="segmented__item"
                >
                  {lang === l && (
                    <motion.span
                      layoutId="hero-lang-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="segmented__pill"
                    />
                  )}
                  <span className="relative z-10">{LOCALE_LABELS[l]}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={(event) => onToggleTheme({ x: event.clientX, y: event.clientY })}
              aria-label={theme === 'dark' ? copy.themeLight[lang] : copy.themeDark[lang]}
              className="grid h-11 w-11 place-items-center rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--accent-border)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Headline column */}
          <div className="lg:col-span-7">
            <p data-hero="greeting" className="text-sm font-semibold text-[var(--accent-text)]">
              {copy.greeting[lang]}
            </p>

            <h1 className="display mt-3 text-[var(--ink)]">
              <GsapText as="span" className="block" text={copy.hero1[lang]} immediate delay={0.15} />
              <GsapText
                as="span"
                className="block text-[var(--muted)]"
                text={copy.hero2[lang]}
                immediate
                delay={0.3}
              />
            </h1>

            <p data-hero="intro" className="body mt-6 max-w-[46ch]">
              {copy.intro[lang]}
            </p>

            <div data-hero="cta">
              <div className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <Magnetic strength={7} className="w-full">
                  <a href={`mailto:${profile.email}`} className="btn btn-primary w-full sm:w-auto">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.heroContact[lang]}</span>
                  </a>
                </Magnetic>

                <Magnetic strength={5} className="w-full">
                  <a
                    href={lang === 'ja' ? docs.ja : docs.en}
                    download
                    className="btn btn-secondary w-full sm:w-auto"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === 'ja' ? copy.docJaShort[lang] : copy.heroResume[lang]}</span>
                  </a>
                </Magnetic>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-ghost col-span-2 w-full sm:col-span-1 sm:w-auto"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-700 dark:text-emerald-400">{copy.copied[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.copyEmail[lang]}</span>
                    </>
                  )}
                </button>
              </div>

              <div
                data-hero="links"
                className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-medium"
              >
                <a href="#work" className="link min-h-[44px] text-[var(--ink)]">
                  <span>{copy.viewWork[lang]}</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a href="#research" className="link min-h-[44px] text-[var(--muted)] hover:text-[var(--ink)]">
                  <span>{copy.viewResearch[lang]}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Profile card */}
          <div data-hero="card" className="lg:col-span-5">
            <div data-hero="cardInner">
            <SpotlightCard className="card p-5 shadow-[var(--shadow-1)] sm:p-6">
              <div className="relative z-10">
                <div className="flex items-center gap-3.5 border-b border-[var(--border)] pb-4">
                  <span
                    dir="ltr"
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--r-md)] bg-[var(--ink)] font-editorial text-lg font-semibold text-[var(--bg)]"
                  >
                    r<span className="text-[var(--accent)]">.</span>
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-bold text-[var(--ink)]">
                      {profile.name[lang]}
                    </p>
                    <p className="truncate text-[11px] text-[var(--muted)]">{profile.role[lang]}</p>
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-1 sm:gap-0">
                  {facts.map((item) => (
                    <div
                      key={item.label}
                      className="min-w-0 sm:flex sm:items-baseline sm:justify-between sm:gap-4 sm:border-b sm:border-[var(--border)] sm:py-2.5 sm:last:border-b-0 sm:last:pb-0"
                    >
                      <dt className="text-[10px] font-medium text-[var(--muted)] sm:shrink-0 sm:text-[11px]">
                        {item.label}
                      </dt>
                      <dd
                        dir={item.ltr ? 'ltr' : undefined}
                        className="mt-0.5 truncate text-[12px] font-medium text-[var(--ink)] sm:mt-0 sm:text-end sm:text-[13px]"
                      >
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4 border-t border-[var(--border)] pt-4">
                  <p className="mb-2 text-[11px] font-medium text-[var(--muted)]">
                    {copy.cardLive[lang]}
                  </p>
                  <div dir="ltr" className="flex flex-wrap items-center gap-2">
                    {profile.liveProducts.map((item) => (
                      <a
                        key={item.name}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="chip"
                      >
                        <span>{item.name}</span>
                        <span aria-hidden="true" className="text-[var(--accent-text)]">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
            </div>
          </div>
        </div>

        {/* Proof strip */}
        <div
          data-hero="stats"
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4 lg:mt-16"
        >
          {stats.map((stat) => (
            <div key={stat.label} data-hero="stat" className="border-t border-[var(--border)] pt-4">
              <p
                dir="ltr"
                className="tabular-nums text-[clamp(1.6rem,2.4vw,2.2rem)] font-bold leading-none tracking-tight text-[var(--ink)]"
              >
                <CountUpNumber target={stat.target} padZero={stat.padZero} />
                {stat.suffix && (
                  <span className="ms-0.5 text-[var(--accent-text)]">{stat.suffix}</span>
                )}
              </p>
              <p className="mt-2 text-[11px] font-medium leading-snug text-[var(--muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
