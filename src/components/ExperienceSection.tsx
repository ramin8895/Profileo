import { ArrowUpRight, BadgeCheck, Check, GraduationCap } from 'lucide-react';
import { copy, type Locale } from '../data/content';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './Reveal';

interface ExperienceSectionProps {
  lang: Locale;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  return (
    <section id="experience" className="section section--alt">
      <div className="wrap">
        <SectionHeader
          label={copy.experienceLabel[lang]}
          title={copy.experienceTitle[lang]}
          intro={copy.jobLead[lang]}
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 lg:grid-cols-12 lg:gap-6">
          <div className="relative space-y-4 lg:col-span-8 lg:space-y-5 lg:ps-7">
            <div
              aria-hidden="true"
              className="absolute inset-y-3 start-0 hidden w-px bg-[var(--border)] lg:block"
            />
            <div
              aria-hidden="true"
              data-rail
              className="absolute inset-y-3 start-0 hidden w-px bg-[var(--accent)] lg:block"
            />
            <SpotlightCard className="card p-5 sm:p-7" reveal>
              <div className="relative z-10">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-[var(--r-md)] bg-[var(--accent-wash)] font-mono-tech text-[11px] font-bold text-[var(--accent-text)]"
                    >
                      01
                    </span>
                    <div>
                      <h3 className="text-lg font-bold leading-tight text-[var(--ink)]">
                        {copy.job[lang]}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[var(--accent-text)]">
                        {copy.company[lang]}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 font-mono-tech text-[10px] text-[var(--muted)]">
                    {copy.jobDate[lang]}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-4">
                  {copy.jobBullets.map((bullet) => (
                    <li
                      key={bullet.en}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[var(--ink-soft)]"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]"
                        aria-hidden="true"
                      />
                      <span>{bullet[lang]}</span>
                    </li>
                  ))}
                </ul>

                <p dir="ltr" className="mt-5 font-mono-tech text-[11px] text-[var(--muted)]">
                  C# · Blazor · ASP.NET Core · Python · YOLOv8 · SQL Server
                </p>
              </div>
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              <SpotlightCard className="card flex h-full flex-col p-5" reveal>
                <div className="relative z-10 flex flex-1 flex-col">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--accent-text)]">
                    {copy.indDate[lang]}
                  </span>
                  <h3 className="mt-2 text-base font-bold leading-snug text-[var(--ink)]">
                    {copy.indTitle[lang]}
                  </h3>
                  <p className="body-sm mt-2 flex-1">{copy.indBody[lang]}</p>
                  <a href="#work" className="link mt-4 self-start text-[13px]">
                    <span>{copy.viewWork[lang]}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </SpotlightCard>

              <SpotlightCard className="card flex h-full flex-col p-5" reveal>
                <div className="relative z-10 flex flex-1 flex-col">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {copy.b2bDate[lang]}
                  </span>
                  <h3 className="mt-2 text-base font-bold leading-snug text-[var(--ink)]">
                    {copy.b2bTitle[lang]}
                  </h3>
                  <p className="body-sm mt-2 flex-1">{copy.b2bBody[lang]}</p>
                  <p dir="ltr" className="mt-4 font-mono-tech text-[11px] text-[var(--muted)]">
                    Next.js · Ant Design · REST API
                  </p>
                </div>
              </SpotlightCard>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:gap-5">
            <div data-reveal className="card p-5">
              <GraduationCap className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-bold text-[var(--ink)]">{copy.education[lang]}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">
                {copy.university[lang]}
              </p>
              <p className="mt-3 border-t border-[var(--border)] pt-3 text-[11px] font-medium text-[var(--ink-soft)]">
                {copy.studying[lang]}
              </p>
            </div>

            <div data-reveal className="card p-5">
              <BadgeCheck className="h-5 w-5 text-[var(--accent-text)]" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-bold text-[var(--ink)]">{copy.certification[lang]}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">
                {copy.certDetail[lang]}
              </p>
            </div>

            <div data-reveal className="card border-dashed p-5 sm:col-span-2 lg:col-span-1">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                {lang === 'fa' ? 'خلاصه' : lang === 'ja' ? 'サマリー' : 'Summary'}
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-soft)]">
                {lang === 'fa'
                  ? 'سه سال ساخت نرم‌افزار عملیاتی: از رابط‌های سازمانی تا محصولات SaaS و بینایی ماشین بلادرنگ.'
                  : lang === 'ja'
                    ? '業務システムのUIからSaaS、リアルタイム画像認識まで、3年間にわたり本番ソフトウェアを構築。'
                    : 'Three years shipping production software: enterprise interfaces, SaaS platforms, and real-time computer vision.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
