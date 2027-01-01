import { useState } from 'react';
import { CalendarCheck2, X } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { submitRsvp, isSupabaseConfigured } from '../lib/supabase';
import type { RsvpPayload } from '../types/wedding';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface RsvpSectionProps {
  onToast: (msg: string) => void;
}

const INITIAL: RsvpPayload = {
  side: 'groom',
  attendance: 'yes',
  name: '',
  phone: '',
  companions: 1,
  meal: 'yes',
  memo: '',
};

export function RsvpSection({ onToast }: RsvpSectionProps) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<RsvpPayload>(INITIAL);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      onToast('성함을 입력해 주세요.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await submitRsvp(form);
      setOpen(false);
      setForm(INITIAL);
      onToast(
        res.savedTo === 'supabase'
          ? '참석 의사가 소중히 전달되었습니다.'
          : '참석 의사가 저장되었습니다. (미리보기 모드)'
      );
    } catch {
      onToast('전송 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="section-block section-block--tight">
      <SectionHeader
        enLabel={WEDDING.rsvp.enLabel}
        title={WEDDING.rsvp.title}
        subtitle={WEDDING.rsvp.description}
      />

      <Reveal delay={100}>
        <button
          type="button"
          className="soft-btn"
          onClick={() => setOpen(true)}
        >
          <CalendarCheck2 size={16} />
          {WEDDING.rsvp.buttonLabel}
        </button>
      </Reveal>

      {open && (
        <div
          className="modal-backdrop"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="참석 의사 전달"
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>참석 의사 전달</h3>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setOpen(false)}
                aria-label="닫기"
              >
                <X size={20} />
              </button>
            </div>

            {!isSupabaseConfigured && (
              <div className="status-pill">
                샘플 모드 · Supabase 연결 시 자동 DB 저장
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <span className="form-label">어느 측 하객이신가요?</span>
                <div className="segment-row">
                  <button
                    type="button"
                    className={`segment-btn ${form.side === 'groom' ? 'is-active' : ''}`}
                    onClick={() => setForm({ ...form, side: 'groom' })}
                  >
                    신랑측
                  </button>
                  <button
                    type="button"
                    className={`segment-btn ${form.side === 'bride' ? 'is-active' : ''}`}
                    onClick={() => setForm({ ...form, side: 'bride' })}
                  >
                    신부측
                  </button>
                </div>
              </div>

              <div className="form-group">
                <span className="form-label">참석 여부</span>
                <div className="segment-row">
                  <button
                    type="button"
                    className={`segment-btn ${form.attendance === 'yes' ? 'is-active' : ''}`}
                    onClick={() => setForm({ ...form, attendance: 'yes' })}
                  >
                    참석할게요
                  </button>
                  <button
                    type="button"
                    className={`segment-btn ${form.attendance === 'no' ? 'is-active' : ''}`}
                    onClick={() => setForm({ ...form, attendance: 'no' })}
                  >
                    마음으로 축하할게요
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="rsvp-name">
                  성함 *
                </label>
                <input
                  id="rsvp-name"
                  className="form-input"
                  placeholder="성함을 입력해 주세요"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="rsvp-phone">
                  연락처 (선택)
                </label>
                <input
                  id="rsvp-phone"
                  className="form-input"
                  placeholder="010-0000-0000"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              {form.attendance === 'yes' && (
                <>
                  <div className="form-group">
                    <label className="form-label" htmlFor="rsvp-people">
                      참석 인원 (본인 포함)
                    </label>
                    <input
                      id="rsvp-people"
                      type="number"
                      min={1}
                      max={10}
                      className="form-input"
                      value={form.companions}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          companions: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <span className="form-label">식사 여부</span>
                    <div className="segment-row segment-row--3">
                      {(
                        [
                          ['yes', '식사 함'],
                          ['no', '식사 안 함'],
                          ['undecided', '미정'],
                        ] as const
                      ).map(([val, label]) => (
                        <button
                          key={val}
                          type="button"
                          className={`segment-btn ${form.meal === val ? 'is-active' : ''}`}
                          onClick={() => setForm({ ...form, meal: val })}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="rsvp-memo">
                  전달할 메시지 (선택)
                </label>
                <textarea
                  id="rsvp-memo"
                  rows={2}
                  className="form-textarea"
                  placeholder="동반인 성함이나 축하 한마디를 남겨주세요"
                  value={form.memo}
                  onChange={(e) => setForm({ ...form, memo: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="primary-btn"
                disabled={submitting}
              >
                {submitting ? '전달 중...' : '참석 의사 전달하기'}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
