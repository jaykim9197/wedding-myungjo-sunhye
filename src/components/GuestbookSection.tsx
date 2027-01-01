import { useEffect, useState } from 'react';
import { PenLine, Trash2, X } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import {
  createGuestbookEntry,
  deleteGuestbookEntry,
  fetchGuestbook,
  isSupabaseConfigured,
} from '../lib/supabase';
import type { GuestbookEntry } from '../types/wedding';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface GuestbookSectionProps {
  onToast: (msg: string) => void;
}

const COLORS: Array<{ key: GuestbookEntry['color']; label: string; hex: string }> = [
  { key: 'cream', label: '크림', hex: '#fffdf5' },
  { key: 'butter', label: '버터', hex: '#fff7dc' },
  { key: 'blush', label: '블러쉬', hex: '#fdf2f0' },
  { key: 'sage', label: '세이지', hex: '#f2f6ef' },
];

export function GuestbookSection({ onToast }: GuestbookSectionProps) {
  const [entries, setEntries] = useState<GuestbookEntry[]>(
    WEDDING.guestbook.sampleEntries
  );
  const [writeOpen, setWriteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<GuestbookEntry | null>(null);
  const [deletePw, setDeletePw] = useState('');

  const [writer, setWriter] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [color, setColor] = useState<GuestbookEntry['color']>('cream');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    void fetchGuestbook().then(setEntries);
  }, []);

  const handleWrite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!writer.trim() || !message.trim() || !password.trim()) {
      onToast('이름, 비밀번호, 축하 메시지를 모두 입력해 주세요.');
      return;
    }
    setSaving(true);
    try {
      const created = await createGuestbookEntry({
        writer,
        password,
        message,
        color,
      });
      setEntries((prev) => [created, ...prev]);
      setWriter('');
      setPassword('');
      setMessage('');
      setWriteOpen(false);
      onToast('소중한 축하 메시지가 등록되었습니다.');
    } catch {
      onToast('방명록 등록 중 오류가 발생했습니다.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteTarget) return;
    try {
      const ok = await deleteGuestbookEntry(deleteTarget.id, deletePw);
      if (!ok) {
        onToast('비밀번호가 일치하지 않습니다.');
        return;
      }
      setEntries((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      setDeleteTarget(null);
      setDeletePw('');
      onToast('방명록이 삭제되었습니다.');
    } catch {
      onToast('삭제 처리 중 오류가 발생했습니다.');
    }
  };

  return (
    <section id="guestbook" className="section-block">
      <SectionHeader
        enLabel={WEDDING.guestbook.enLabel}
        title={WEDDING.guestbook.title}
        subtitle={WEDDING.guestbook.subtitle}
      />

      <div className="postit-grid">
        {entries.slice(0, 8).map((entry, idx) => (
          <Reveal
            key={entry.id}
            delay={(idx % 2) * 80}
            className={`postit-card postit-card--${entry.color || 'cream'}`}
          >
            <p className="postit-msg">{entry.message}</p>
            <div className="postit-footer">
              <span>From. {entry.writer}</span>
              <button
                type="button"
                className="postit-del"
                onClick={() => {
                  setDeleteTarget(entry);
                  setDeletePw('');
                }}
                aria-label="방명록 삭제"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <button
          type="button"
          className="soft-btn"
          onClick={() => setWriteOpen(true)}
        >
          <PenLine size={15} />
          축하 메시지 남기기
        </button>
      </Reveal>

      {writeOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setWriteOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="방명록 작성"
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>방명록 작성</h3>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setWriteOpen(false)}
                aria-label="닫기"
              >
                <X size={20} />
              </button>
            </div>

            {!isSupabaseConfigured && (
              <div className="status-pill">
                샘플 모드 · Supabase 연결 시 실시간 공유
              </div>
            )}

            <form onSubmit={handleWrite}>
              <div className="form-group">
                <label className="form-label" htmlFor="gb-writer">
                  이름
                </label>
                <input
                  id="gb-writer"
                  className="form-input"
                  placeholder="성함을 입력해 주세요"
                  maxLength={20}
                  value={writer}
                  onChange={(e) => setWriter(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="gb-pw">
                  비밀번호 (삭제 시 사용)
                </label>
                <input
                  id="gb-pw"
                  type="password"
                  className="form-input"
                  placeholder="숫자 4자리 이상"
                  maxLength={20}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <span className="form-label">포스트잇 색상</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  {COLORS.map((c) => (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setColor(c.key)}
                      style={{
                        flex: 1,
                        padding: '8px 4px',
                        borderRadius: 8,
                        background: c.hex,
                        border:
                          color === c.key
                            ? '2px solid var(--color-emp)'
                            : '1px solid var(--color-emp-border)',
                        fontSize: 12,
                        cursor: 'pointer',
                      }}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="gb-msg">
                  축하 메시지
                </label>
                <textarea
                  id="gb-msg"
                  rows={4}
                  className="form-textarea"
                  placeholder="따뜻한 축하의 한마디를 남겨주세요"
                  maxLength={240}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="primary-btn" disabled={saving}>
                {saving ? '등록 중...' : '포스트잇 붙이기'}
              </button>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div
          className="modal-backdrop"
          onClick={() => setDeleteTarget(null)}
          role="dialog"
          aria-modal="true"
          aria-label="방명록 삭제 확인"
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>방명록 삭제</h3>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setDeleteTarget(null)}
                aria-label="닫기"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleDelete}>
              <div className="form-group">
                <label className="form-label" htmlFor="gb-del-pw">
                  작성 시 입력한 비밀번호
                </label>
                <input
                  id="gb-del-pw"
                  type="password"
                  className="form-input"
                  value={deletePw}
                  onChange={(e) => setDeletePw(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="primary-btn">
                삭제하기
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
