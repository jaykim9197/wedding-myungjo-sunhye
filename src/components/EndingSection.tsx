import { Link2, MessageCircle } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { copyToClipboard, shareViaKakao } from '../lib/share';
import { Reveal } from './Reveal';
import { PhotoSlot } from './PhotoSlot';

interface EndingSectionProps {
  onToast: (msg: string) => void;
}

export function EndingSection({ onToast }: EndingSectionProps) {
  const { ending, groom, bride } = WEDDING;

  const handleKakao = async () => {
    const mode = await shareViaKakao();
    if (mode === 'copied') {
      onToast('청첩장 주소가 복사되었습니다. 카카오톡에 붙여넣어 주세요!');
    }
  };

  const handleCopyUrl = async () => {
    const ok = await copyToClipboard(window.location.href);
    onToast(ok ? '청첩장 주소가 복사되었습니다.' : '복사에 실패했습니다.');
  };

  return (
    <footer id="ending" className="ending-section">
      <Reveal>
        <p className="ending-script">{ending.scriptTitle}</p>
        <p className="ending-en-names">
          {groom.englishName} &nbsp;/&nbsp; {bride.englishName}
        </p>
      </Reveal>

      <Reveal variant="photo" delay={100} className="ending-photo-stage">
        <PhotoSlot
          src={ending.image}
          alt="엔딩 웨딩 사진"
          label=""
          dark
        />
        <div className="ending-photo-overlay">
          <div className="ending-letter">
            {ending.letterLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <span className="ending-sign">{ending.signature}</span>
        </div>
      </Reveal>

      <Reveal delay={120} className="share-actions">
        <button
          type="button"
          className="kakao-share-btn"
          onClick={handleKakao}
        >
          <MessageCircle size={17} />
          카카오톡으로 초대장 보내기
        </button>

        <button
          type="button"
          className="soft-btn"
          style={{ width: '100%' }}
          onClick={handleCopyUrl}
        >
          <Link2 size={15} />
          청첩장 주소 복사하기
        </button>
      </Reveal>

      <p className="footer-credit">
        {groom.englishName} ♥ {bride.englishName}
      </p>
    </footer>
  );
}
