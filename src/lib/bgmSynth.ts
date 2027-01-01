/**
 * 내장 오르골 피아노 사운드 엔진 (MP3 파일이 없을 때 기본 재생)
 * public/audio/bgm.mp3 를 추가하고 wedding.ts 의 audioSrc 를 설정하면 MP3가 우선 재생됩니다.
 */
export class GentleMusicBox {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private step = 0;
  private playing = false;

  // 따뜻한 C Major / Am7 아르페지오 진행
  private readonly notes = [
    523.25, 659.25, 783.99, 1046.5, 783.99, 659.25,
    440.0, 523.25, 659.25, 880.0, 659.25, 523.25,
    349.23, 440.0, 523.25, 698.46, 523.25, 440.0,
    392.0, 493.88, 587.33, 783.99, 587.33, 493.88,
  ];

  start() {
    if (this.playing) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.playing = true;
    const playNote = () => {
      if (!this.playing || !this.ctx) return;
      const freq = this.notes[this.step % this.notes.length];
      this.step += 1;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const harmonic = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = 'triangle';
      harmonic.frequency.setValueAtTime(freq * 2, now);

      const hGain = this.ctx.createGain();
      hGain.gain.setValueAtTime(0.08, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

      osc.connect(gain);
      harmonic.connect(hGain);
      hGain.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 1.5);
      harmonic.stop(now + 1.5);
    };

    playNote();
    this.timer = window.setInterval(playNote, 580);
  }

  stop() {
    this.playing = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }
}
