import { useState } from 'react';
import { ArrowUpRight, BookOpen, Download, FileText } from 'lucide-react';
import { copy, type Locale } from '../data/content';
import { researchPapers, type ResearchPaper } from '../data/research';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './Reveal';

interface ResearchSectionProps {
  lang: Locale;
  onOpenPaper: (paper: ResearchPaper) => void;
}

function PaperCover({
  paper,
  lang,
  onOpenPaper,
}: {
  paper: ResearchPaper;
  lang: Locale;
  onOpenPaper: (paper: ResearchPaper) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpenPaper(paper)}
      aria-label={paper.readLabel[lang]}
      className="group/cover relative flex aspect-[16/10] w-full overflow-hidden rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface-2)] text-start transition-colors hover:border-[var(--accent-border)]"
    >
      {paper.coverImage && !imgError ? (
        <img
          src={paper.coverImage}
          alt={paper.coverAlt[lang]}
          width={640}
          height={400}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`h-full w-full transition-transform duration-500 ease-out group-hover/cover:scale-[1.03] ${
            paper.id === 'multinational-anpr' ? 'object-cover object-top' : 'object-cover object-center'
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#1b2023] to-[#0f1214] p-4 text-[#F4F1EA]">
          <span className="font-mono-tech text-[10px] text-[#FF9E6D]">{paper.conferenceShort}</span>
          <div>
            <FileText className="mb-2 h-5 w-5 text-[#FF9E6D]" aria-hidden="true" />
            <p className="text-sm font-semibold leading-snug">{paper.title[lang]}</p>
          </div>
          <span className="font-mono-tech text-[10px] text-[#A8AEB2]">
            PDF, {paper.pages} pp.
          </span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3.5 pb-2.5 pt-10 text-[10px] text-white"
      >
        <span className="font-mono-tech">{paper.conferenceShort}</span>
        <span className="inline-flex items-center gap-1 font-medium">
          <FileText className="h-3 w-3" />
          <span dir="ltr" className="tabular-nums">PDF, {paper.pages}</span>
        </span>
      </div>
    </button>
  );
}

export function ResearchSection({ lang, onOpenPaper }: ResearchSectionProps) {
  return (
    <section id="research" className="section section--alt">
      <div className="wrap">
        <SectionHeader
          label={copy.researchLabel[lang]}
          title={copy.researchTitle[lang]}
          intro={copy.researchIntro[lang]}
        />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-2">
          {researchPapers.map((paper) => (
            <article key={paper.id} data-reveal className="h-full">
              <SpotlightCard className="card card--hover flex h-full flex-col p-4 sm:p-6">
                <div className="relative z-10 flex h-full flex-col">
                  <PaperCover paper={paper} lang={lang} onOpenPaper={onOpenPaper} />

                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--muted)]">
                    <span className="font-semibold text-[var(--accent-text)]">
                      {paper.label[lang]}
                    </span>
                    <span>{paper.format[lang]}</span>
                    <span className="tabular-nums">
                      {new Intl.NumberFormat(lang).format(paper.pages)}{' '}
                      {lang === 'fa' ? 'صفحه' : lang === 'ja' ? 'ページ' : 'pages'}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold leading-snug text-[var(--ink)] sm:text-xl">
                    {paper.title[lang]}
                  </h3>

                  <p className="mt-2 text-[11px] font-medium text-[var(--ink-soft)]">
                    {paper.authors[lang]}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--muted)]">{paper.conference[lang]}</p>

                  <p className="body-sm mt-3">{paper.description[lang]}</p>

                  <ul className="mt-3 space-y-1.5 border-t border-[var(--border)] pt-3">
                    {paper.highlights.map((item) => (
                      <li
                        key={item.en}
                        className="flex gap-2 text-[11px] leading-relaxed text-[var(--ink-soft)]"
                      >
                        <span aria-hidden="true" className="text-[var(--accent-text)]">
                          —
                        </span>
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <p dir="ltr" className="mb-3 truncate font-mono-tech text-[10px] text-[var(--muted)]">
                      {paper.tags.join(', ')}
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenPaper(paper)}
                        className="btn btn-primary btn-sm"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{paper.readLabel[lang]}</span>
                      </button>

                      <a
                        href={paper.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <span>{paper.exploreLabel[lang]}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <a href={paper.file} download={paper.downloadName} className="btn btn-ghost btn-sm">
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{paper.downloadLabel[lang]}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
