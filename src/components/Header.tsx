import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Globe2, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { copy, locales, type Locale } from '../data/content';

interface HeaderProps {
  lang: Locale;
  theme: 'dark' | 'light';
  onChangeLang: (lang: Locale) => void;
  onToggleTheme: (point?: { x: number; y: number }) => void;
}

const SECTION_IDS = ['work', 'research', 'about', 'experience', 'remote'] as const;

const LOCALE_LABELS: Record<Locale, string> = {
  fa: 'فارسی',
  en: 'English',
  ja: '日本語',
};

export function Header({ lang, theme, onChangeLang, onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('work');
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 240, damping: 32, restDelta: 0.001 });

  useMotionValueEvent(scrollY, 'change', (y) => {
    const delta = y - lastY.current;
    setScrolled(y > 10);
    if (mobileOpen || y < 140) {
      setHidden(false);
    } else if (delta > 8) {
      setHidden(true);
    } else if (delta < -8) {
      setHidden(false);
    }
    lastY.current = y;
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const navLinks = [
    { id: 'work', label: copy.navWork[lang] },
    { id: 'research', label: copy.navResearch[lang] },
    { id: 'about', label: copy.navAbout[lang] },
    { id: 'experience', label: copy.navExperience[lang] },
    { id: 'remote', label: copy.navRemote[lang] },
  ];

  return (
    <>
      <motion.header
        animate={{ y: hidden && !mobileOpen ? '-104%' : '0%' }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-[border-color,box-shadow,background-color] duration-300 ${
          scrolled
            ? 'border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_86%,transparent)] shadow-[0_10px_30px_-24px_rgba(20,23,26,0.5)]'
            : 'border-transparent bg-[color-mix(in_srgb,var(--bg)_72%,transparent)]'
        }`}
      >
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <a
            href="#top"
            dir="ltr"
            translate="no"
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-[15px] font-bold tracking-tight text-[var(--ink)] transition-colors hover:text-[var(--accent-text)]"
          >
            ramin.hamehpour<span className="text-[var(--accent-text)]">.</span>
          </a>

          <nav
            aria-label={lang === 'fa' ? 'ناوبری اصلی' : lang === 'ja' ? 'メインナビゲーション' : 'Main navigation'}
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-[var(--ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-active-nav"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--accent-wash)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#contact"
              className="btn btn-primary btn-sm hidden sm:inline-flex"
            >
              <span>{copy.navContact[lang]}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              aria-label={copy.navContact[lang]}
              className="grid h-11 w-11 place-items-center rounded-[var(--r-md)] border border-[var(--border)] text-[var(--ink)] transition-colors hover:border-[var(--accent-border)] sm:hidden"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-label={copy.menu[lang]}
              className="grid h-11 w-11 place-items-center rounded-[var(--r-md)] border border-[var(--border)] text-[var(--ink)] transition-colors hover:border-[var(--accent-border)] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: lang === 'fa' ? '100% 50%' : '0% 50%' }}
          className="h-[2px] w-full bg-[var(--accent)]"
        />
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-[var(--bg)] lg:hidden"
          >
            <div className="wrap flex h-16 shrink-0 items-center justify-between border-b border-[var(--border)]">
              <span dir="ltr" translate="no" className="text-[15px] font-bold tracking-tight text-[var(--ink)]">
                ramin.hamehpour<span className="text-[var(--accent-text)]">.</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={lang === 'fa' ? 'بستن منو' : lang === 'ja' ? 'メニューを閉じる' : 'Close menu'}
                className="grid h-11 w-11 place-items-center rounded-[var(--r-md)] border border-[var(--border)] text-[var(--ink)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="wrap flex flex-1 flex-col justify-center gap-1 py-6">
              {navLinks.map((item, index) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.04, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex min-h-[56px] items-center justify-between border-b border-[var(--border)] text-lg font-semibold text-[var(--ink)]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-[11px] text-[var(--muted-soft)]">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="wrap safe-bottom flex shrink-0 flex-col gap-3 pb-6">
              <div className="flex items-center gap-2">
                <div className="segmented flex-1">
                  <Globe2 className="mx-1.5 h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
                  {locales.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => onChangeLang(l)}
                      aria-pressed={lang === l}
                      data-active={lang === l}
                      className="segmented__item flex-1 justify-center"
                    >
                      {lang === l && (
                        <motion.span
                          layoutId="mobile-lang-pill"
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
                  className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                  ) : (
                    <Moon className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                  )}
                </button>
              </div>

              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="btn btn-primary w-full"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{copy.navContact[lang]}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
