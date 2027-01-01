import { useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { PhotoSlot } from './PhotoSlot';

interface GallerySectionProps {
  onToast: (msg: string) => void;
}

export function GallerySection({ onToast }: GallerySectionProps) {
  const { gallery } = WEDDING;
  const initialCount = gallery.initialRows * 3;
  const [expanded, setExpanded] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const realImages = gallery.images.filter((i) => Boolean(i.src));
  const visibleImages = expanded
    ? gallery.images
    : gallery.images.slice(0, initialCount);

  const hasMore = !expanded && gallery.images.length > initialCount;

  const move = (delta: number) => {
    if (realImages.length === 0) return;
    setActiveIdx((prev) => {
      if (prev === null) return null;
      return (prev + delta + realImages.length) % realImages.length;
    });
  };

  const handleOpen = (src: string) => {
    if (!src) {
      onToast('웨딩 사진이 추후 등록될 예정입니다.');
      return;
    }
    const idx = realImages.findIndex((item) => item.src === src);
    if (idx >= 0) setActiveIdx(idx);
  };

  return (
    <section id="gallery" className="section-block">
      <SectionHeader enLabel={gallery.enLabel} title={gallery.title} />

      <div className="gallery-grid">
        {visibleImages.map((img, idx) => (
          <Reveal
            key={img.alt + idx}
            variant="photo"
            delay={(idx % 3) * 70}
          >
            <button
              type="button"
              className="gallery-thumb"
              onClick={() => handleOpen(img.src)}
              aria-label={`${img.alt} 크게 보기`}
              style={{ width: '100%' }}
            >
              <PhotoSlot
                src={img.src}
                alt={img.alt}
                label={`PHOTO ${String(idx + 1).padStart(2, '0')}`}
              />
            </button>
          </Reveal>
        ))}
      </div>

      {hasMore && (
        <Reveal>
          <button
            type="button"
            className="soft-btn"
            onClick={() => setExpanded(true)}
          >
            사진 더보기 ({gallery.images.length - initialCount}장)
            <ChevronDown size={15} />
          </button>
        </Reveal>
      )}

      {activeIdx !== null && realImages[activeIdx] && (
        <div
          className="lightbox"
          onClick={() => setActiveIdx(null)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 40) {
              move(dx > 0 ? -1 : 1);
            }
            touchStartX.current = null;
          }}
          role="dialog"
          aria-modal="true"
          aria-label="갤러리 확대 보기"
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActiveIdx(null)}
            aria-label="닫기"
          >
            <X size={20} />
          </button>

          <img
            src={realImages[activeIdx].src}
            alt={realImages[activeIdx].alt}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />

          <div className="lightbox-nav" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-arrow"
              onClick={() => move(-1)}
              aria-label="이전 사진"
            >
              <ChevronLeft size={20} />
            </button>
            <span>
              {activeIdx + 1} / {realImages.length}
            </span>
            <button
              type="button"
              className="lightbox-arrow"
              onClick={() => move(1)}
              aria-label="다음 사진"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
