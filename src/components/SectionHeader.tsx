import { Reveal } from './Reveal';

interface SectionHeaderProps {
  enLabel: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ enLabel, title, subtitle }: SectionHeaderProps) {
  return (
    <Reveal className="section-header">
      <p className="section-en">{enLabel}</p>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
