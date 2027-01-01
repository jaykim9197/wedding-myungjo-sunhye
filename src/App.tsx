import { useCallback, useRef, useState } from 'react';
import { WEDDING } from './data/wedding';
import { OpeningCurtain } from './components/OpeningCurtain';
import { FloatingParticles } from './components/FloatingParticles';
import { BgmPlayer } from './components/BgmPlayer';
import { FloatingNav } from './components/FloatingNav';
import { CoverSection } from './components/CoverSection';
import { IntroSection } from './components/IntroSection';
import { ProfileSection } from './components/ProfileSection';
import { CalendarSection } from './components/CalendarSection';
import { MiddlePhoto } from './components/MiddlePhoto';
import { TimelineSection } from './components/TimelineSection';
import { LocationSection } from './components/LocationSection';
import { RsvpSection } from './components/RsvpSection';
import { GallerySection } from './components/GallerySection';
import { AccountSection } from './components/AccountSection';
import { GuestbookSection } from './components/GuestbookSection';
import { SnapSection } from './components/SnapSection';
import { EndingSection } from './components/EndingSection';

export default function App() {
  const [showOpening, setShowOpening] = useState(WEDDING.opening.enabled);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  return (
    <div className="app-shell">
      {showOpening && <OpeningCurtain onDone={() => setShowOpening(false)} />}

      <FloatingParticles />
      <BgmPlayer />
      <FloatingNav />

      <main className="invitation-canvas">
        <CoverSection />

        <IntroSection />

        <ProfileSection />

        <CalendarSection />

        <MiddlePhoto
          src={WEDDING.middlePhotos[0] || ''}
          alt="웨딩 감성 사진 1"
          label="EDITORIAL PHOTO 01"
        />

        <TimelineSection />

        <MiddlePhoto
          src={WEDDING.middlePhotos[1] || ''}
          alt="웨딩 감성 사진 2"
          label="EDITORIAL PHOTO 02"
        />

        <LocationSection onToast={showToast} />

        <RsvpSection onToast={showToast} />

        <GallerySection onToast={showToast} />

        <AccountSection onToast={showToast} />

        <GuestbookSection onToast={showToast} />

        <SnapSection onToast={showToast} />

        <EndingSection onToast={showToast} />
      </main>

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
