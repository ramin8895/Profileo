import { VelocityMarquee } from './motion-primitives';

const ITEMS = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'NestJS',
  'Prisma',
  'PostgreSQL',
  'Python',
  'YOLOv8',
  'OpenCV',
  'FastAPI',
  'Redis Streams',
  'C# / .NET',
  'Blazor',
  'React Native',
];

export function TechMarquee() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="group relative overflow-hidden border-b border-[var(--border)] bg-[var(--surface-2)] py-3.5"
    >
      <VelocityMarquee baseSpeed={36} className="edge-fade-x">
        {repeated.map((tech, idx) => (
          <div key={`${tech}-${idx}`} className="flex shrink-0 items-center gap-7 pe-7">
            <span className="font-mono-tech text-[11px] font-medium tracking-wide text-[var(--muted)] transition-colors duration-200 group-hover:text-[var(--ink)]">
              {tech}
            </span>
            <span className="text-[9px] text-[var(--accent-text)]/60">✦</span>
          </div>
        ))}
      </VelocityMarquee>
    </div>
  );
}
