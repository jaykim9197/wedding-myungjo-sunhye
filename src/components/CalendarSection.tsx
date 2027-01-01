import { useEffect, useMemo, useState } from 'react';
import { WEDDING } from '../data/wedding';
import { Reveal } from './Reveal';

const DOW = ['일', '월', '화', '수', '목', '금', '토'];

function calcCountdown(targetIso: string) {
  const target = new Date(targetIso).getTime();
  const diff = target - Date.now();
  const isPast = diff <= 0;
  const abs = Math.abs(diff);

  const days = Math.floor(abs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((abs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((abs / (1000 * 60)) % 60);
  const seconds = Math.floor((abs / 1000) % 60);
  const ceilDays = Math.ceil(diff / (1000 * 60 * 60 * 24));

  return { days, hours, minutes, seconds, ceilDays, isPast };
}

export function CalendarSection() {
  const { weddingDate } = WEDDING;
  const hasDate = Boolean(
    weddingDate.iso && weddingDate.year > 0 && weddingDate.month > 0 && weddingDate.day > 0
  );

  const [nowState, setNowState] = useState(() =>
    hasDate ? calcCountdown(weddingDate.iso) : null
  );

  useEffect(() => {
    if (!hasDate) return;
    setNowState(calcCountdown(weddingDate.iso));
    const id = window.setInterval(() => {
      setNowState(calcCountdown(weddingDate.iso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [hasDate, weddingDate.iso]);

  const cells = useMemo(() => {
    if (!hasDate) {
      return Array.from({ length: 30 }, (_, idx) => ({
        day: idx + 1,
        dow: idx % 7,
      }));
    }
    const firstDow = new Date(weddingDate.year, weddingDate.month - 1, 1).getDay();
    const daysInMonth = new Date(weddingDate.year, weddingDate.month, 0).getDate();
    const arr: Array<{ day: number | null; dow: number }> = [];
    for (let i = 0; i < firstDow; i += 1) {
      arr.push({ day: null, dow: i });
    }
    for (let d = 1; d <= daysInMonth; d += 1) {
      arr.push({ day: d, dow: (firstDow + d - 1) % 7 });
    }
    return arr;
  }, [hasDate, weddingDate.year, weddingDate.month]);

  const pad = (n: number) => String(n).padStart(2, '0');
  const dotDate = hasDate
    ? `${weddingDate.year}.${pad(weddingDate.month)}.${pad(weddingDate.day)}`
    : 'YYYY . MM . DD';

  return (
    <section id="calendar" className="section-block">
      <Reveal>
        <p className="calendar-date-big">{dotDate}</p>
        <p className="calendar-time-sub">
          {hasDate
            ? `${weddingDate.weekdayKo} ${weddingDate.timeKo}`
            : '예식 일시 추후 안내'}
        </p>
      </Reveal>

      <Reveal delay={100} className="calendar-card">
        <div
          className="calendar-grid"
          style={!hasDate ? { opacity: 0.45 } : undefined}
        >
          {DOW.map((d, idx) => (
            <span
              key={d}
              className={`cal-dow ${idx === 0 ? 'sun' : idx === 6 ? 'sat' : ''}`}
            >
              {d}
            </span>
          ))}
          {cells.map((cell, idx) => (
            <span
              key={idx}
              className={`cal-day ${cell.dow === 0 ? 'sun' : cell.dow === 6 ? 'sat' : ''} ${
                hasDate && cell.day === weddingDate.day ? 'is-wedding' : ''
              }`}
            >
              {cell.day ?? ''}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="dday-boxes">
          <div className="dday-box">
            <div className="dday-num">{nowState ? nowState.days : '--'}</div>
            <div className="dday-label">DAYS</div>
          </div>
          <div className="dday-box">
            <div className="dday-num">
              {nowState ? pad(nowState.hours) : '--'}
            </div>
            <div className="dday-label">HOUR</div>
          </div>
          <div className="dday-box">
            <div className="dday-num">
              {nowState ? pad(nowState.minutes) : '--'}
            </div>
            <div className="dday-label">MIN</div>
          </div>
          <div className="dday-box">
            <div className="dday-num">
              {nowState ? pad(nowState.seconds) : '--'}
            </div>
            <div className="dday-label">SEC</div>
          </div>
        </div>

        <p className="dday-sentence">
          {!nowState ? (
            <>예식 일시 확정 후 디데이가 자동으로 표시됩니다.</>
          ) : (
            <>
              {weddingDate.ddayPrefix}{' '}
              {nowState.isPast ? (
                <strong>{Math.abs(nowState.ceilDays)}일 지났습니다.</strong>
              ) : nowState.ceilDays === 0 ? (
                <strong>바로 오늘입니다 ♥</strong>
              ) : (
                <>
                  <strong>{nowState.ceilDays}일</strong> 남았습니다.
                </>
              )}
            </>
          )}
        </p>
      </Reveal>
    </section>
  );
}
