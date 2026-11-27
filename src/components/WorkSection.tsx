import { useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Building2, ScanLine, Search, ShoppingBag, X } from 'lucide-react';
import { copy, type Locale } from '../data/content';
import { projects, type Project, type ProjectCategory } from '../data/projects';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../lib/gsap';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeader } from './SectionHeader';

interface WorkSectionProps {
  lang: Locale;
  category: 'all' | ProjectCategory;
  onChangeCategory: (category: 'all' | ProjectCategory) => void;
  searchQuery: string;
  onChangeSearch: (query: string) => void;
  activeTech: string | null;
  onClearTech: () => void;
  onSelectProject: (project: Project) => void;
}

const STATUS_KEY = {
  live: 'live',
  development: 'development',
  delivered: 'delivered',
} as const;

const PREVIEW_WIDTH = 320;
const PREVIEW_HEIGHT = 200;

const CATEGORY_ICON = {
  saas: ShoppingBag,
  enterprise: Building2,
  ai: ScanLine,
} as const;

interface ProjectRowProps {
  project: Project;
  index: number;
  lang: Locale;
  onHover: () => void;
  onLeave: () => void;
  onMove: (event: ReactPointerEvent<HTMLElement>) => void;
  onSelect: () => void;
}

function ProjectRow({ project, index, lang, onHover, onLeave, onMove, onSelect }: ProjectRowProps) {
  const CategoryIcon = CATEGORY_ICON[project.category];
  const stack = project.stack;

  return (
    <article
      onPointerEnter={onHover}
      onPointerLeave={onLeave}
      onPointerMove={onMove}
      className="group relative border-t border-[var(--border)] transition-colors duration-200 hover:bg-[var(--accent-wash)] focus-within:bg-[var(--accent-wash)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-0 w-[2px] origin-top scale-y-0 bg-[var(--accent)] transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-y-100 group-focus-within:scale-y-100"
      />
      <button
        type="button"
        onClick={onSelect}
        aria-label={`${copy.details[lang]}: ${project.title[lang]}`}
        className="absolute inset-0 z-10 focus-visible:outline-offset-[-3px]"
      />

      <div className="flex items-center gap-3 py-3.5 sm:gap-5 sm:py-4">
        <span className="hidden w-6 shrink-0 font-mono-tech text-[11px] tabular-nums text-[var(--muted-soft)] transition-colors duration-200 group-hover:text-[var(--accent-text)] sm:block">
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
              {project.name}
            </span>
            <span className="hidden font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--muted-soft)] sm:inline">
              {copy[project.category][lang]}
            </span>
            <span className="font-mono-tech text-[10px] tabular-nums text-[var(--muted)]">
              {project.year}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] text-[var(--muted)]">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  project.status === 'live' ? 'bg-emerald-500' : 'bg-[var(--border-strong)]'
                }`}
              />
              {copy[STATUS_KEY[project.status]][lang]}
            </span>
          </div>

          <h3 className="mt-1 text-[16px] font-semibold leading-snug text-[var(--ink)] sm:text-[18px]">
            {project.title[lang]}
          </h3>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <p className="line-clamp-2 min-w-0 flex-1 text-[12.5px] leading-relaxed text-[var(--muted)] sm:line-clamp-1 sm:text-[13px]">
              {project.summary[lang]}
            </p>

            <div dir="ltr" className="hidden shrink-0 flex-wrap gap-1.5 sm:flex">
              {stack.slice(0, 2).map((tech) => (
                <span
                  key={tech}
                  className="rounded-[var(--r-xs)] border border-[var(--border)] bg-[var(--surface)]/70 px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--muted)]"
                >
                  {tech}
                </span>
              ))}
              {stack.slice(2, 4).map((tech) => (
                <span
                  key={tech}
                  className="hidden rounded-[var(--r-xs)] border border-[var(--border)] bg-[var(--surface)]/70 px-1.5 py-0.5 font-mono-tech text-[10px] text-[var(--muted)] md:inline"
                >
                  {tech}
                </span>
              ))}
              {stack.length > 4 && (
                <span className="hidden px-1 py-0.5 font-mono-tech text-[10px] text-[var(--muted-soft)] md:inline">
                  +{stack.length - 4}
                </span>
              )}
            </div>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="relative grid h-11 w-14 shrink-0 place-items-center overflow-hidden rounded-[var(--r-sm)] border border-[var(--border)] bg-[var(--surface-2)] sm:hidden"
        >
          <span
            className="absolute inset-0 opacity-70"
            style={{
              background: 'radial-gradient(120% 120% at 20% 0%, var(--accent-wash), transparent 72%)',
            }}
          />
          <CategoryIcon className="relative h-4 w-4 text-[var(--accent-text)]" strokeWidth={1.6} />
        </span>

        <span
          aria-hidden="true"
          className="hidden h-9 w-9 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] group-focus-within:border-[var(--accent)] sm:grid"
        >
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-[var(--ease-out)] group-hover:scale-x-100 rtl:origin-right"
      />
    </article>
  );
}

export function WorkSection({
  lang,
  category,
  onChangeCategory,
  searchQuery,
  onChangeSearch,
  activeTech,
  onClearTech,
  onSelectProject,
}: WorkSectionProps) {
  const filters: Array<{ value: 'all' | ProjectCategory; label: string }> = [
    { value: 'all', label: copy.all[lang] },
    { value: 'saas', label: copy.saas[lang] },
    { value: 'enterprise', label: copy.enterprise[lang] },
    { value: 'ai', label: copy.ai[lang] },
  ];

  const visibleProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === 'all' || project.category === category;
      const matchesTech =
        !activeTech || project.stack.some((s) => s.toLowerCase().includes(activeTech.toLowerCase()));
      const haystack = [
        project.name,
        project.title[lang],
        project.summary[lang],
        project.stack.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      const matchesQuery = query.length === 0 || haystack.includes(query);
      return matchesCategory && matchesTech && matchesQuery;
    });
  }, [category, searchQuery, activeTech, lang]);

  const listRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const moveRef = useRef<{ x: (value: number) => void; y: (value: number) => void } | null>(null);
  const [hovered, setHovered] = useState<Project | null>(null);
  const [canHover, setCanHover] = useState(false);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const rows = listRef.current?.querySelectorAll('article');
        if (!rows || rows.length === 0) return;
        gsap.fromTo(
          rows,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.04,
            ease: 'power3.out',
            overwrite: true,
          },
        );
        ScrollTrigger.refresh();
      });
    },
    { scope: listRef, dependencies: [category, activeTech] },
  );

  useGSAP(
    () => {
      const preview = previewRef.current;
      if (!preview) return;
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      setCanHover(true);
      moveRef.current = {
        x: gsap.quickTo(preview, 'x', { duration: 0.4, ease: 'power3' }),
        y: gsap.quickTo(preview, 'y', { duration: 0.4, ease: 'power3' }),
      };

      return () => {
        moveRef.current = null;
      };
    },
    { scope: previewRef },
  );

  const handleRowMove = (event: ReactPointerEvent<HTMLElement>) => {
    const move = moveRef.current;
    if (!move) return;
    const maxX = window.innerWidth - PREVIEW_WIDTH - 16;
    const maxY = window.innerHeight - PREVIEW_HEIGHT - 16;
    move.x(Math.max(16, Math.min(event.clientX + 28, maxX)));
    move.y(Math.max(16, Math.min(event.clientY + 24, maxY)));
  };

  return (
    <section id="work" className="section">
      <div className="wrap">
        <SectionHeader
          label={copy.selectedLabel[lang]}
          title={copy.selectedTitle[lang]}
          intro={copy.selectedIntro[lang]}
          aside={
            <p className="font-mono-tech text-[11px] text-[var(--muted)]">
              <span className="tabular-nums text-[var(--ink)]">
                {String(visibleProjects.length).padStart(2, '0')}
              </span>
              <span className="mx-1.5 opacity-40">/</span>
              <span className="tabular-nums">{String(projects.length).padStart(2, '0')}</span>
            </p>
          }
        />

        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label={copy.selectedLabel[lang]}
            className="segmented no-scrollbar -mx-1 max-w-full overflow-x-auto px-1"
          >
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => onChangeCategory(filter.value)}
                aria-pressed={category === filter.value}
                data-active={category === filter.value}
                className="segmented__item shrink-0"
              >
                {category === filter.value && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="segmented__pill"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 start-3 my-auto h-4 w-4 text-[var(--muted)]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onChangeSearch(event.target.value)}
              placeholder={copy.searchPlaceholder[lang]}
              aria-label={copy.searchPlaceholder[lang]}
              className="field pe-9"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onChangeSearch('')}
                aria-label={copy.clearFilter[lang]}
                className="absolute inset-y-0 end-1.5 my-auto grid h-8 w-8 place-items-center rounded-[var(--r-sm)] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {activeTech && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-[var(--muted)]">
            <span>{copy.filteredByTech[lang]}</span>
            <button type="button" onClick={onClearTech} className="chip">
              <span dir="ltr">{activeTech}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        )}

        {visibleProjects.length === 0 ? (
          <div className="card mt-8 flex flex-col items-center gap-3 px-6 py-16 text-center">
            <p className="text-sm text-[var(--muted)]">{copy.noProjectsFound[lang]}</p>
            <button
              type="button"
              onClick={() => {
                onChangeCategory('all');
                onChangeSearch('');
                onClearTech();
              }}
              className="btn btn-secondary btn-sm"
            >
              {copy.clearFilter[lang]}
            </button>
          </div>
        ) : (
          <div ref={listRef} className="mt-7 border-b border-[var(--border)] sm:mt-9">
            {visibleProjects.map((project, index) => (
              <ProjectRow
                key={project.slug}
                project={project}
                index={index}
                lang={lang}
                onHover={() => {
                  if (canHover) setHovered(project);
                }}
                onLeave={() =>
                  setHovered((current) => (current?.slug === project.slug ? null : current))
                }
                onMove={handleRowMove}
                onSelect={() => onSelectProject(project)}
              />
            ))}
          </div>
        )}
      </div>

      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-30 ${canHover ? 'hidden lg:block' : 'hidden'}`}
      >
        <div
          className={`w-[320px] transition-[opacity,transform] duration-200 ease-[var(--ease-out)] ${
            hovered ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          {hovered && (
            <div className="rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-[var(--shadow-2)]">
              <ProjectVisual slug={hovered.slug} />
              <div className="flex items-center justify-between px-1.5 pb-0.5 pt-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
                  {hovered.name}
                </span>
                <span className="font-mono-tech text-[10px] tabular-nums text-[var(--muted)]">
                  {hovered.year}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
