import { useMemo } from 'react';

export function FloatingParticles() {
  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${(i * 7.3 + 4) % 94}%`,
        size: 6 + (i % 4) * 2.5,
        duration: 11 + (i % 5) * 2.4,
        delay: -(i * 1.3),
        drift: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 12)}px`,
      })),
    []
  );

  return (
    <div className="particles-layer" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size * 0.72}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              '--drift': p.drift,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
