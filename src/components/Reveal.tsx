import type { CSSProperties, ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  variant?: 'up' | 'photo' | 'left' | 'right';
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  style,
}: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  const variantClass = variant === 'up' ? '' : `reveal-${variant}`;

  return (
    <div
      ref={ref}
      className={`reveal ${variantClass} ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{
        ...style,
        ...(delay ? { transitionDelay: `${delay}ms` } : {}),
      }}
    >
      {children}
    </div>
  );
}
