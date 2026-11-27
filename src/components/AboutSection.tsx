import { Code2, Cpu, Download, Layers3 } from 'lucide-react';
import { copy, docs, type Locale } from '../data/content';
import { projects } from '../data/projects';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './Reveal';

interface AboutSectionProps {
  lang: Locale;
  onSelectTech: (tech: string) => void;
}

export function AboutSection({ lang, onSelectTech }: AboutSectionProps) {
  const groups = [
    {
      icon: Code2,
      label: copy.frontend[lang],
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'React Native', 'Zustand', 'TanStack Query'],
    },
    {
      icon: Layers3,
      label: copy.backend[lang],
      items: ['Node.js', 'NestJS', 'Prisma', 'C#', 'Blazor', 'PostgreSQL', 'Redis'],
    },
    {
      icon: Cpu,
      label: copy.aiTools[lang],
      items: ['Python', 'YOLOv8', 'OpenCV', 'FastAPI', 'pgvector', 'Celery'],
    },
  ];

  const countMatchingProjects = (tech: string) =>
    projects.filter((p) => p.stack.some((s) => s.toLowerCase().includes(tech.toLowerCase()))).length;

  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHeader
          label={copy.aboutLabel[lang]}
          title={copy.aboutTitle[lang]}
          intro={copy.aboutBody[lang]}
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="body">{copy.aboutBody2[lang]}</p>
            <p className="mt-4 text-[11px] font-medium leading-relaxed text-[var(--muted)]">
              {copy.spoken[lang]}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="card p-5 sm:p-6">
              <p className="eyebrow">{lang === 'fa' ? 'رزومه‌ها' : lang === 'ja' ? '履歴書' : 'Résumés'}</p>
              <ul className="mt-4 space-y-2">
                <li>
                  <a
                    href={docs.en}
                    download
                    className="group flex min-h-[44px] items-center justify-between gap-3 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 transition-colors hover:border-[var(--accent-border)]"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink)]">
                      <Download className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                      <span>{copy.docEn[lang]}</span>
                    </span>
                    <span className="font-mono-tech text-[10px] text-[var(--muted)]">PDF</span>
                  </a>
                </li>
                <li>
                  <a
                    href={docs.ja}
                    download
                    className="group flex min-h-[44px] items-center justify-between gap-3 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 transition-colors hover:border-[var(--accent-border)]"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink)]">
                      <Download className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                      <span>{copy.docJaShort[lang]}</span>
                    </span>
                    <span className="font-mono-tech text-[10px] text-[var(--muted)]">PDF</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--border)] pt-8 sm:mt-16 sm:pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="h3">{copy.stackTitle[lang]}</h3>
            <p className="text-[11px] text-[var(--muted)]">{copy.stackHint[lang]}</p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
            {groups.map((group) => (
              <SpotlightCard key={group.label} className="card p-4 sm:p-5" reveal>
                <div className="relative z-10">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-[var(--r-sm)] bg-[var(--accent-wash)] text-[var(--accent-text)]">
                      <group.icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <h4 className="text-[13px] font-bold text-[var(--ink)]">{group.label}</h4>
                  </div>

                  <div dir="ltr" className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((tech) => {
                      const matchCount = countMatchingProjects(tech);
                      const disabled = matchCount === 0;
                      return (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => onSelectTech(tech)}
                          disabled={disabled}
                          title={disabled ? tech : `${tech} · ${matchCount}`}
                          className={`chip ${disabled ? 'cursor-default opacity-45 hover:border-[var(--border)] hover:text-[var(--ink)]' : ''}`}
                        >
                          <span>{tech}</span>
                          {!disabled && (
                            <span className="tabular-nums text-[10px] text-[var(--muted)]">
                              {matchCount}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
