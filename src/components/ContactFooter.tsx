import { useState } from 'react';
import { ArrowUp, ArrowUpRight, BriefcaseBusiness, Check, Code2, Copy, Download, Mail } from 'lucide-react';
import { copy, docs, profile, type Locale } from '../data/content';
import { GsapText } from './GsapText';
import { AuroraField } from './motion-primitives';
import { SpotlightCard } from './Reveal';

interface ContactFooterProps {
  lang: Locale;
}

export function ContactFooter({ lang }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const resumeLabel =
    lang === 'fa' ? 'دریافت رزومه (PDF)' : lang === 'ja' ? '履歴書・職務経歴書' : 'Résumés (PDF)';

  return (
    <>
      <section id="contact" className="section relative overflow-hidden">
        <AuroraField intensity="strong" />
        <div aria-hidden="true" className="grid-dots pointer-events-none absolute inset-0 opacity-40" />

        <div className="wrap relative">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">{copy.contactLabel[lang]}</p>
              <h2 className="display mt-4 text-[var(--ink)]">
                <GsapText text={copy.contactTitle[lang]} />
              </h2>
              <p className="body mt-5 max-w-[46ch]">{copy.contactBody[lang]}</p>

              <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a href={`mailto:${profile.email}`} className="btn btn-primary w-full sm:w-auto">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.sendEmail[lang]}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn btn-secondary w-full sm:w-auto"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>{copy.copied[lang]}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.copyEmail[lang]}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <SpotlightCard className="card h-full p-5 sm:p-6 lg:col-span-5" reveal>
              <div className="relative z-10 space-y-5">
                <div>
                  <p className="text-[11px] font-medium text-[var(--muted)]">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    dir="ltr"
                    className="mt-1 inline-flex items-center gap-1.5 break-all font-mono-tech text-[13px] font-semibold text-[var(--ink)] transition-colors hover:text-[var(--accent-text)]"
                  >
                    <span>{profile.email}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <div className="border-t border-[var(--border)] pt-4">
                  <p className="mb-2.5 text-[11px] font-medium text-[var(--muted)]">{resumeLabel}</p>
                  <ul className="space-y-1.5">
                    {[
                      { href: docs.en, label: copy.docEn[lang] },
                      { href: docs.ja, label: copy.docJa[lang] },
                    ].map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          download
                          className="flex min-h-[44px] items-center gap-2.5 rounded-[var(--r-sm)] px-1 text-[13px] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent-text)]"
                        >
                          <Download className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                          <span>{item.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-4 text-[13px] font-medium">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      <footer className="bg-[var(--surface-2)]">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-6 text-[11px] text-[var(--muted)]">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {profile.name[lang]}
          </p>
          <p className="order-last w-full sm:order-none sm:w-auto">{copy.footerNote[lang]}</p>
          <a href="#top" className="link min-h-[44px] items-center text-[var(--ink)]">
            <span>{copy.backTop[lang]}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
