import { useEffect, useState } from 'react';
import { Clock, Globe2, Layers3, Users } from 'lucide-react';
import { copy, type Locale } from '../data/content';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './Reveal';

interface RemoteSectionProps {
  lang: Locale;
}

function formatClock(date: Date, timeZone?: string) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone,
    }).format(date);
  } catch {
    return '--:--';
  }
}

function getTehranHourFraction(date: Date): number {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Tehran',
    }).formatToParts(date);
    const hours = Number(parts.find((part) => part.type === 'hour')?.value ?? 12);
    const minutes = Number(parts.find((part) => part.type === 'minute')?.value ?? 0);
    return hours + minutes / 60;
  } catch {
    return 12;
  }
}

const OVERLAP_START = 3.5;
const OVERLAP_LENGTH = 9;

export function RemoteSection({ lang }: RemoteSectionProps) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 10000);
    return () => window.clearInterval(id);
  }, []);

  const clocks = [
    { label: copy.tzTehran[lang], value: formatClock(now, 'Asia/Tehran'), accent: false },
    { label: copy.tzTokyo[lang], value: formatClock(now, 'Asia/Tokyo'), accent: true },
    { label: copy.tzLocal[lang], value: formatClock(now), accent: false },
  ];

  const tehranFraction = getTehranHourFraction(now);

  const pillars = [
    { icon: Layers3, title: copy.soloTitle[lang], body: copy.soloBody[lang] },
    { icon: Users, title: copy.teamTitle[lang], body: copy.teamBody[lang] },
    { icon: Globe2, title: copy.langTitle[lang], body: copy.langBody[lang] },
  ];

  return (
    <section id="remote" className="section">
      <div className="wrap">
        <SectionHeader
          label={copy.remoteLabel[lang]}
          title={copy.remoteTitle[lang]}
          intro={copy.remoteIntro[lang]}
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 lg:grid-cols-12 lg:gap-6">
          <SpotlightCard className="card p-5 sm:p-6 lg:col-span-5" reveal>
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[var(--ink)]">
                  <Clock className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                  <h3 className="text-[13px] font-bold">{copy.tzTitle[lang]}</h3>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[var(--muted)]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="live-dot absolute inset-0 rounded-full bg-emerald-500" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  LIVE
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 divide-x divide-[var(--border)] border-y border-[var(--border)] py-4 rtl:divide-x-reverse">
                {clocks.map((clock) => (
                  <div key={clock.label} className="px-3 first:ps-0 last:pe-0">
                    <p className="truncate text-[10px] text-[var(--muted)]">{clock.label}</p>
                    <p
                      dir="ltr"
                      className={`mt-1 font-mono-tech text-xl font-bold tabular-nums ${
                        clock.accent ? 'text-[var(--accent-text)]' : 'text-[var(--ink)]'
                      }`}
                    >
                      {clock.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-[11px] font-medium text-[var(--ink-soft)]">
                {copy.tzNote[lang]}
              </p>

              <div dir="ltr" className="mt-5" aria-label={copy.tzBar[lang]}>
                <div className="relative h-2.5 w-full rounded-full bg-[var(--surface-2)] ring-1 ring-inset ring-[var(--border)]">
                  <div
                    style={{ left: `${(OVERLAP_START / 24) * 100}%`, width: `${(OVERLAP_LENGTH / 24) * 100}%` }}
                    className="absolute inset-y-0 rounded-full bg-[var(--accent)]/85"
                  />
                  <div
                    style={{ left: `${(tehranFraction / 24) * 100}%` }}
                    className="absolute -inset-y-1.5 w-px -translate-x-1/2 bg-[var(--ink)]"
                  >
                    <span className="absolute -top-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--ink)]" />
                  </div>
                </div>
                <div className="mt-2 flex justify-between font-mono-tech text-[9px] text-[var(--muted)]">
                  {['00', '06', '12', '18', '24'].map((tick) => (
                    <span key={tick}>{tick}:00</span>
                  ))}
                </div>
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-[var(--muted)]">{copy.tzBar[lang]}</p>
            </div>
          </SpotlightCard>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 lg:col-span-7">
            {pillars.map((pillar, index) => (
              <SpotlightCard key={pillar.title} className="card flex h-full flex-col p-5" reveal>
                <div className="relative z-10 flex flex-1 flex-col">
                  <div className="flex items-center justify-between">
                    <span className="grid h-8 w-8 place-items-center rounded-[var(--r-sm)] bg-[var(--accent-wash)] text-[var(--accent-text)]">
                      <pillar.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono-tech text-[10px] text-[var(--muted)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[13px] font-bold leading-snug text-[var(--ink)]">
                    {pillar.title}
                  </h3>
                  <p className="body-sm mt-2 flex-1">{pillar.body}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
