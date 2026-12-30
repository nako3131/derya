// Zero-dependency Web Audio API procedural melancholic/romantic ambient soundtrack

class StoryAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.mood = 'sad'; // 'sad' | 'sunset' | 'bouquet' | 'happy' | 'envelope' | 'hug' | 'parting'
    this.timer = null;
    this.step = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return true;
  }

  toggle() {
    if (!this.enabled) {
      if (!this.init()) return false;
      this.enabled = true;
      this.startLoop();
    } else {
      this.enabled = false;
      this.stopLoop();
    }
    return this.enabled;
  }

  setMood(mood) {
    if (this.mood === mood) return;
    this.mood = mood;
  }

  playSoftChime(freq = 587.33) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 1.15);
  }

  playNote(freq, duration = 2.2, volume = 0.04, type = 'sine') {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.frequency.exponentialRampToValueAtTime(340, now + duration);

    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + duration);

    const g2 = this.ctx.createGain();
    g2.gain.value = 0.18;

    osc.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  startLoop() {
    this.stopLoop();
    const scales = {
      sad: [220.0, 261.63, 293.66, 329.63, 261.63, 246.94, 196.0, 220.0],       // A minor melancholic
      sunset: [261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 293.66, 329.63],    // Warm nostalgic Cmaj/Am
      bouquet: [293.66, 369.99, 440.0, 523.25, 493.88, 440.0, 369.99, 440.0],   // Tender hopeful
      happy: [329.63, 392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 392.0],    // Dreamy Maj7 music-box
      envelope: [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63], // Intimate Cmaj7
      hug: [349.23, 440.0, 523.25, 659.25, 698.46, 659.25, 523.25, 440.0],      // Uplifting warm Fmaj7
      parting: [220.0, 196.0, 174.61, 164.81, 196.0, 174.61, 146.83, 164.81],   // Slow fading minor
    };

    const tick = () => {
      if (!this.enabled) return;
      const notes = scales[this.mood] || scales.sad;
      const note = notes[this.step % notes.length];
      this.playNote(note, 2.5, 0.038, 'sine');
      if (this.step % 2 === 0) {
        this.playNote(note * 0.5, 3.2, 0.024, 'triangle');
      }
      this.step++;
      const interval = this.mood === 'happy' || this.mood === 'hug' ? 920 : 1280;
      this.timer = setTimeout(tick, interval);
    };

    tick();
  }

  stopLoop() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}
