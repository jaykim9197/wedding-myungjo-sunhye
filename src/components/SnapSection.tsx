import { useRef, useState } from 'react';
import { Camera, Upload, X } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { isSupabaseConfigured, uploadGuestSnap } from '../lib/supabase';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { PhotoSlot } from './PhotoSlot';

interface SnapSectionProps {
  onToast: (msg: string) => void;
}

export function SnapSection({ onToast }: SnapSectionProps) {
  const { snap } = WEDDING;
  const [open, setOpen] = useState(false);
  const [uploader, setUploader] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadedThumbs, setUploadedThumbs] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const urls: string[] = [];
      for (const file of Array.from(files).slice(0, 5)) {
        const res = await uploadGuestSnap(file, uploader);
        urls.push(res.previewUrl);
      }
      setUploadedThumbs((prev) => [...urls, ...prev]);
      onToast(
        isSupabaseConfigured
          ? `${urls.length}장의 스냅 사진이 업로드되었습니다!`
          : `${urls.length}장 미리보기 완료 (Supabase Storage 연결 시 자동 저장)`
      );
      setOpen(false);
    } catch {
      onToast('사진 업로드 중 오류가 발생했습니다.');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <section id="snap" className="section-block section-block--tight">
      <SectionHeader
        enLabel={snap.enLabel}
        title={snap.title}
        subtitle={snap.description}
      />

      <Reveal variant="photo" className="snap-fan">
        {snap.previewImages.map((src, i) => (
          <div key={i} className="snap-polaroid">
            <PhotoSlot
              src={src}
              alt={`스냅 예시 ${i + 1}`}
              label={`SNAP 0${i + 1}`}
            />
          </div>
        ))}
      </Reveal>

      <Reveal delay={100} className="snap-box">
        <ul className="snap-bullets">
          {snap.bullets.map((b, i) => (
            <li key={i}>
              {i + 1}. {b}
            </li>
          ))}
        </ul>

        <p className="snap-reward">{snap.rewardText}</p>

        {uploadedThumbs.length > 0 && (
          <div
            style={{
              display: 'flex',
              gap: 6,
              justifyContent: 'center',
              marginBottom: 14,
              flexWrap: 'wrap',
            }}
          >
            {uploadedThumbs.slice(0, 4).map((url, idx) => (
              <img
                key={url + idx}
                src={url}
                alt="업로드된 스냅"
                style={{
                  width: 56,
                  height: 56,
                  objectFit: 'cover',
                  borderRadius: 6,
                  border: '1px solid var(--color-emp-border)',
                }}
              />
            ))}
          </div>
        )}

        <button
          type="button"
          className="soft-btn"
          onClick={() => setOpen(true)}
        >
          <Camera size={15} />
          스냅 사진 공유하기
        </button>
      </Reveal>

      {open && (
        <div
          className="modal-backdrop"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="하객 스냅 사진 업로드"
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>스냅 사진 공유하기</h3>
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
                샘플 모드 · Supabase Storage 연결 시 자동 보관
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="snap-uploader">
                보내시는 분 성함 (선택)
              </label>
              <input
                id="snap-uploader"
                className="form-input"
                placeholder="예: 신랑 친구 현우"
                value={uploader}
                onChange={(e) => setUploader(e.target.value)}
              />
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              style={{ display: 'none' }}
              onChange={(e) => void handleFiles(e.target.files)}
            />

            <button
              type="button"
              className="primary-btn"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
            >
              <Upload size={16} />
              {uploading ? '업로드 중...' : '앨범에서 사진 선택 (최대 5장)'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
