import type { ReactNode } from 'react';
import { GsapText } from './GsapText';

interface SectionHeaderProps {
  label: string;
  title: string;
  intro?: string;
  aside?: ReactNode;
}

export function SectionHeader({ label, title, intro, aside }: SectionHeaderProps) {
  return (
    <header className="section-head">
      <div>
        <p className="eyebrow">{label}</p>
        <h2 className="h2 mt-3">
          <GsapText text={title} />
        </h2>
      </div>
      {intro ? (
        <div className="flex flex-col gap-4">
          <p className="section-head__intro">{intro}</p>
          {aside}
        </div>
      ) : (
        aside
      )}
    </header>
  );
}
