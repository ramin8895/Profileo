import { motion } from 'motion/react';
import { CalendarDays, Search, ShoppingBag } from 'lucide-react';
import type { ReactNode } from 'react';

interface ProjectVisualProps {
  slug: string;
  large?: boolean;
}

function Chrome({ url, dark = false }: { url: string; dark?: boolean }) {
  return (
    <div
      className={`flex shrink-0 items-center gap-1.5 border-b px-2.5 py-1.5 ${
        dark ? 'border-white/10 bg-white/[0.04]' : 'border-[var(--border)] bg-[var(--surface-2)]'
      }`}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-white/25' : 'bg-[var(--border-strong)]'}`}
        />
      ))}
      <span
        className={`ms-1.5 truncate font-mono-tech text-[9px] tracking-tight ${
          dark ? 'text-white/45' : 'text-[var(--muted-soft)]'
        }`}
      >
        {url}
      </span>
    </div>
  );
}

function Frame({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div
      className={`flex h-full w-full flex-col overflow-hidden rounded-[10px] border ${
        dark
          ? 'border-white/10 bg-[#0E1214]'
          : 'border-[var(--border)] bg-[var(--surface)]'
      }`}
    >
      {children}
    </div>
  );
}

function VisionWindow({ slug }: { slug: string }) {
  const camera = slug === 'coldino' ? 'CAM_02 · GATE' : 'CAM_01 · ENTRY';
  return (
    <Frame dark>
      <Chrome url={`rtsp://${slug}.local/stream`} dark />
      <div className="relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden p-2.5">
        <motion.div
          animate={{ y: ['-10%', '110%'] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/40 to-transparent"
        />

        <div className="relative z-10 flex items-center justify-between font-mono-tech text-[9px] text-white/45">
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-emerald-400" />
            {camera}
          </span>
          <span className="text-emerald-300/80">YOLOv8</span>
        </div>

        <svg viewBox="0 0 420 130" className="relative z-10 mx-auto w-full max-w-[300px]" fill="none">
          <path d="M20 120 L140 20 M400 120 L280 20 M210 125 V18" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="6 8" />
          <path d="m130 90 10-42q2-8 12-8h116q10 0 12 8l10 42v28H130V90Z" fill="#CBD5D0" />
          <path d="m148 52-7 30h138l-7-30H148Z" fill="#253530" />
          <rect x="138" y="96" width="24" height="8" rx="3" fill="#F4F6E2" />
          <rect x="258" y="96" width="24" height="8" rx="3" fill="#F4F6E2" />
          <rect x="184" y="102" width="52" height="14" rx="2" fill="#FFFFFF" />
          <path d="M118 55V35h26m132 0h26v20m0 48v20h-26m-132 0h-26v-20" stroke="#8FD8A0" strokeWidth="1.5" />
          <motion.rect
            x="178"
            y="98"
            width="64"
            height="22"
            rx="3"
            stroke="#FF9E6D"
            strokeWidth="1.5"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <text x="180" y="92" fill="#FF9E6D" fontSize="8" fontFamily="monospace">
            PLATE LOCKED
          </text>
        </svg>

        <div className="relative z-10 flex items-center justify-between font-mono-tech text-[9px] text-white/35">
          <span>REDIS STREAMS</span>
          <span>87.6% EXACT</span>
        </div>
      </div>
    </Frame>
  );
}

function SearchWindow() {
  return (
    <Frame>
      <Chrome url="search.nexcart.ir" />
      <div className="flex min-h-0 flex-1 flex-col justify-center gap-2 p-3">
        <div className="flex items-center justify-between gap-2 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1.5">
          <span className="flex min-w-0 items-center gap-1.5 text-[10px] text-[var(--muted)]">
            <Search className="h-3 w-3 shrink-0 text-[var(--accent-text)]" />
            <span className="truncate">ergonomic desk setup…</span>
          </span>
          <span className="shrink-0 font-mono-tech text-[9px] text-[var(--muted-soft)]">pgvector</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { label: 'INTENT', score: '0.94' },
            { label: 'CONTEXT', score: '0.89' },
            { label: 'SYNONYM', score: '0.84' },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.07 }}
              className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-1.5 py-1.5 text-center"
            >
              <p className="font-mono-tech text-[8px] text-[var(--muted-soft)]">{item.label}</p>
              <p className="mt-0.5 font-mono-tech text-[11px] font-semibold text-[var(--accent-text)]">
                {item.score}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function CalendarWindow() {
  return (
    <Frame>
      <Chrome url="calendro.ir" />
      <div className="flex min-h-0 flex-1 flex-col gap-2 p-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[10px] font-semibold text-[var(--ink)]">
            <CalendarDays className="h-3 w-3 text-[var(--accent-text)]" />
            <span>آبان ۱۴۰۴</span>
          </span>
          <span className="font-mono-tech text-[8px] text-[var(--muted-soft)]">JALALI</span>
        </div>
        <div className="grid flex-1 grid-cols-5 gap-1.5">
          {['SAT', 'SUN', 'MON', 'TUE', 'WED'].map((day, idx) => (
            <div key={day} className="flex flex-col gap-1">
              <p className="text-center font-mono-tech text-[8px] text-[var(--muted-soft)]">{day}</p>
              <div
                className={`rounded-md py-1 text-center font-mono-tech text-[10px] font-semibold ${
                  idx === 2
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'bg-[var(--surface-2)] text-[var(--ink)]'
                }`}
              >
                {14 + idx}
              </div>
              <div className="h-1.5 rounded-sm bg-[var(--accent)]/25" />
              {idx % 2 === 0 && <div className="h-1.5 rounded-sm bg-[var(--border-strong)]/60" />}
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function CommerceWindow({ slug }: { slug: string }) {
  return (
    <Frame>
      <Chrome url={slug === 'nexcart' ? 'nexcart.ir' : `${slug}.ir`} />
      <div className="flex min-h-0 flex-1 flex-col gap-2 p-3">
        <div className="flex items-center gap-1.5">
          <ShoppingBag className="h-3 w-3 text-[var(--accent-text)]" />
          <span className="font-mono-tech text-[8px] text-[var(--muted-soft)]">MULTI-TENANT</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { k: 'STORES', v: 'Multi' },
            { k: 'SSL', v: 'Auto' },
            { k: 'UPTIME', v: '99.9%' },
          ].map((item) => (
            <div key={item.k} className="rounded-md bg-[var(--surface-2)] px-1.5 py-1.5">
              <p className="font-mono-tech text-[7px] text-[var(--muted-soft)]">{item.k}</p>
              <p className="mt-0.5 font-mono-tech text-[10px] font-semibold text-[var(--ink)]">
                {item.v}
              </p>
            </div>
          ))}
        </div>
        <div className="flex min-h-0 flex-1 items-end gap-1">
          {[35, 58, 44, 72, 65, 92, 78, 86, 100, 82].map((h, i) => (
            <motion.div
              key={i}
              initial={{ scaleY: 0.3, opacity: 0.6 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: `${h}%`, transformOrigin: 'bottom' }}
              className="flex-1 rounded-t-[2px] bg-[var(--accent)]/70 transition-colors duration-200 group-hover:bg-[var(--accent)]"
            />
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function ProjectVisual({ slug, large = false }: ProjectVisualProps) {
  const isCalendar = slug === 'calendro';
  const isVision = slug === 'coldino' || slug === 'smart-parking';
  const isSearch = slug === 'semantic-search';

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className={`relative w-full overflow-hidden rounded-[var(--r-lg)] border border-[var(--border)] bg-[var(--surface-2)] ${
        large ? 'aspect-[16/9] p-3 sm:p-5' : 'aspect-[16/10] p-2.5 sm:p-3'
      }`}
    >
      {isVision ? (
        <VisionWindow slug={slug} />
      ) : isSearch ? (
        <SearchWindow />
      ) : isCalendar ? (
        <CalendarWindow />
      ) : (
        <CommerceWindow slug={slug} />
      )}
    </div>
  );
}
