import { useEffect, useState } from 'react';
import { WEDDING } from '../data/wedding';

interface OpeningCurtainProps {
  onDone: () => void;
}

export function OpeningCurtain({ onDone }: OpeningCurtainProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [leaving, setLeaving] = useState(false);

  const dismiss = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(onDone, 820);
  };

  useEffect(() => {
    const t1 = window.setTimeout(() => setSlideIdx(1), 1500);
    const t2 = window.setTimeout(() => dismiss(), 3400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`opening-overlay ${leaving ? 'is-leaving' : ''}`}
      onClick={dismiss}
      role="presentation"
    >
      <div className="opening-card">
        <div className="opening-bg-slides">
          {WEDDING.opening.images.map((src, i) => (
            <img
              key={src + i}
              src={src}
              alt=""
              className={slideIdx === i ? 'active' : ''}
            />
          ))}
        </div>
        <div className="opening-scrim" />
        <div className="opening-content">
          <p className="opening-kicker">{WEDDING.opening.subtitle}</p>
          <h1 className="opening-names">
            {WEDDING.groom.fullName} ♥ {WEDDING.bride.fullName}
          </h1>
          <p className="opening-msg">{WEDDING.opening.message}</p>
          <button
            type="button"
            className="opening-skip"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
          >
            초대장 열기
          </button>
        </div>
      </div>
    </div>
  );
}
