import { useState } from 'react';
import { ArrowUp, ListFilter, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'intro', label: '인사말' },
  { id: 'profile', label: '신랑 · 신부 소개' },
  { id: 'calendar', label: '예식 일시 · 달력' },
  { id: 'timeline', label: '우리의 타임라인' },
  { id: 'location', label: '오시는 길' },
  { id: 'rsvp', label: '참석 의사 전달' },
  { id: 'gallery', label: '웨딩 갤러리' },
  { id: 'account', label: '마음 전하실 곳' },
  { id: 'guestbook', label: '방명록' },
  { id: 'snap', label: '하객 스냅 공유' },
];

export function FloatingNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const jumpTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="floating-tools">
        <button
          type="button"
          className="floating-circle-btn"
          onClick={() => setMenuOpen(true)}
          aria-label="섹션 목차 열기"
        >
          <ListFilter size={18} />
        </button>
        <button
          type="button"
          className="floating-circle-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="맨 위로 이동"
        >
          <ArrowUp size={18} />
        </button>
      </div>

      {menuOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setMenuOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="청첩장 목차"
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>청첩장 목차</h3>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="닫기"
              >
                <X size={20} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="segment-btn"
                  style={{ padding: '12px 10px', textAlign: 'center' }}
                  onClick={() => jumpTo(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
