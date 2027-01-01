import { ChevronDown } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { PhotoSlot } from './PhotoSlot';

export function CoverSection() {
  const { cover, bride, groom } = WEDDING;

  return (
    <section
      id="cover"
      className="cover-section"
      style={{ '--cover-accent': cover.accentColor } as React.CSSProperties}
    >
      <PhotoSlot
        src={cover.mainPhoto}
        alt={`${groom.fullName} ♥ ${bride.fullName} 메인 웨딩 사진`}
        label="MAIN COVER PHOTO"
        className="cover-photo"
        loading="eager"
      />
      <div className="cover-vignette" />

      {/* Top Arched Gold Typography */}
      <svg
        className="cover-arc cover-arc--top"
        viewBox="0 0 430 140"
        aria-label={cover.topArcText}
      >
        <defs>
          <path
            id="topArcTextPath"
            d="M 48 118 Q 215 18 382 118"
            fill="none"
          />
          <path
            id="topArcUnderline"
            d="M 68 128 Q 215 44 362 128"
            fill="none"
          />
        </defs>
        <text fontSize="48">
          <textPath href="#topArcTextPath" startOffset="50%" textAnchor="middle">
            {cover.topArcText}
          </textPath>
        </text>
        <use
          href="#topArcUnderline"
          stroke={cover.accentColor}
          strokeWidth="1.2"
          fill="none"
          opacity="0.85"
        />
      </svg>

      {/* 4-Corner Rotated Edge Labels */}
      <span className="cover-edge cover-edge--tl">{bride.englishName}</span>
      <span className="cover-edge cover-edge--bl">{groom.englishName}</span>
      <span className="cover-edge cover-edge--tr">{cover.dateDot}</span>
      <span className="cover-edge cover-edge--br">{cover.weekdayEnglish}</span>

      {/* Bottom Arched Gold Typography */}
      <svg
        className="cover-arc cover-arc--bottom"
        viewBox="0 0 430 140"
        aria-label={cover.bottomArcText}
      >
        <defs>
          <path
            id="bottomArcTextPath"
            d="M 42 48 Q 215 142 388 48"
            fill="none"
          />
          <path
            id="bottomArcUnderline"
            d="M 64 62 Q 215 152 366 62"
            fill="none"
          />
        </defs>
        <text fontSize="48">
          <textPath
            href="#bottomArcTextPath"
            startOffset="50%"
            textAnchor="middle"
          >
            {cover.bottomArcText}
          </textPath>
        </text>
        <use
          href="#bottomArcUnderline"
          stroke={cover.accentColor}
          strokeWidth="1.2"
          fill="none"
          opacity="0.85"
        />
      </svg>

      <div className="cover-scroll-cue" aria-hidden="true">
        <span>SCROLL</span>
        <ChevronDown size={14} />
      </div>
    </section>
  );
}
