import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { GentleMusicBox } from '../lib/bgmSynth';

export function BgmPlayer() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<GentleMusicBox | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      synthRef.current?.stop();
    };
  }, []);

  if (!WEDDING.bgm.enabled) return null;

  const toggle = async () => {
    if (WEDDING.bgm.audioSrc) {
      if (!audioRef.current) {
        const audio = new Audio(WEDDING.bgm.audioSrc);
        audio.loop = true;
        audio.volume = 0.45;
        audioRef.current = audio;
      }
      if (playing) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        try {
          await audioRef.current.play();
          setPlaying(true);
        } catch {
          setPlaying(false);
        }
      }
      return;
    }

    if (!synthRef.current) {
      synthRef.current = new GentleMusicBox();
    }
    if (playing) {
      synthRef.current.stop();
      setPlaying(false);
    } else {
      synthRef.current.start();
      setPlaying(true);
    }
  };

  return (
    <button
      type="button"
      className={`bgm-btn ${playing ? 'is-playing' : ''}`}
      onClick={toggle}
      aria-label={playing ? '배경음악 끄기' : '배경음악 켜기'}
      title={`BGM: ${WEDDING.bgm.title}`}
    >
      {playing ? <Volume2 size={13} /> : <VolumeX size={13} />}
      <span className="bgm-bars" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
    </button>
  );
}
