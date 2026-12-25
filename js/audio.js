/**
 * ============================================================================
 * AUDIO ENGINE: PROCEDURAL WEB AUDIO SYNTHESIZER & DYNAMIC SOUNDTRACK
 * ============================================================================
 * Menghasilkan musik visual novel secara prosedural menggunakan Web Audio API:
 * 1. Tema Kontemplatif ("Angin di Kaki Pegunungan Biru") saat fase dialog tsundere.
 * 2. Tema Resolusi Ceria ("Langkah di Bawah Langit Harapan") saat variabel Kepekaan
 *    membuka adegan berlari bersama di hamparan bunga putih.
 * 3. Efek suara interaktif: desau bunga saat berlari, lonceng kepekaan, dan angin.
 */

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.windGain = null;

    this.isMuted = false;
    this.isInitialized = false;
    this.currentMode = 'contemplative'; // 'contemplative' | 'cheerful'
    this.sequencerTimer = null;
    this.stepIndex = 0;
    this.lastRustleTime = 0;
  }

  init() {
    if (this.isInitialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.65;
    this.masterGain.connect(this.ctx.destination);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.55;
    this.musicGain.connect(this.masterGain);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.7;
    this.sfxGain.connect(this.masterGain);

    this.isInitialized = true;
    this.startWindAmbience();
    this.startMusicSequencer();
  }

  toggleMute() {
    if (!this.isInitialized) {
      this.init();
      this.isMuted = false;
      return this.isMuted;
    }
    this.isMuted = !this.isMuted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0.0001 : 0.65, now, 0.08);
    }
    return this.isMuted;
  }

  /**
   * Suara desau angin lembut di padang bunga menggunakan filtered white noise
   */
  startWindAmbience() {
    if (!this.ctx) return;
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 420;
    filter.Q.value = 4.5;

    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0.025;

    whiteNoise.connect(filter);
    filter.connect(this.windGain);
    this.windGain.connect(this.masterGain);

    whiteNoise.start(0);
  }

  /**
   * Mengubah mode musik dengan transisi gain halus (Crossfade)
   * @param {'contemplative'|'cheerful'} mode
   */
  setMusicMode(mode) {
    if (!this.isInitialized) this.init();
    if (this.currentMode === mode) return;

    this.currentMode = mode;
    this.stepIndex = 0;

    if (this.sequencerTimer) {
      clearInterval(this.sequencerTimer);
    }

    if (this.ctx && this.musicGain) {
      const now = this.ctx.currentTime;
      this.musicGain.gain.setValueAtTime(0.08, now);
      this.musicGain.gain.exponentialRampToValueAtTime(0.62, now + 1.2);
    }

    if (mode === 'cheerful') {
      this.playResolutionFanfare();
    }

    this.startMusicSequencer();
  }

  startMusicSequencer() {
    if (!this.ctx) return;
    if (this.sequencerTimer) clearInterval(this.sequencerTimer);

    const intervalMs = this.currentMode === 'cheerful' ? 235 : 440;

    this.sequencerTimer = setInterval(() => {
      if (this.isMuted || !this.ctx || this.ctx.state !== 'running') return;
      if (this.currentMode === 'contemplative') {
        this.tickContemplativeStep();
      } else {
        this.tickCheerfulStep();
      }
      this.stepIndex++;
    }, intervalMs);
  }

  /**
   * Tema Kontemplatif: Arpeggio piano lembut bernuansa F Lydian / A Minor
   */
  tickContemplativeStep() {
    // Progression: Fmaj7 -> G6 -> Em7 -> Am9
    const arpeggioNotes = [
      349.23, 440.00, 523.25, 659.25, 523.25, 440.00, 698.46, 659.25, // Fmaj7
      392.00, 493.88, 587.33, 659.25, 587.33, 493.88, 783.99, 659.25, // G6
      329.63, 392.00, 493.88, 587.33, 493.88, 392.00, 659.25, 587.33, // Em7
      440.00, 523.25, 659.25, 783.99, 659.25, 523.25, 698.46, 587.33  // Am9
    ];

    const idx = this.stepIndex % arpeggioNotes.length;
    const freq = arpeggioNotes[idx];

    // Main soft felt-piano note
    this.playTone({
      freq,
      type: 'triangle',
      duration: 1.35,
      volume: 0.14,
      attack: 0.04
    });

    // Warm bass root on beat 0 of each 8-step bar
    if (idx % 8 === 0) {
      const bassRoots = [174.61, 196.00, 164.81, 220.00];
      const bar = Math.floor(idx / 8);
      this.playTone({
        freq: bassRoots[bar],
        type: 'sine',
        duration: 2.8,
        volume: 0.18,
        attack: 0.08
      });
    }
  }

  /**
   * Tema Resolusi Ceria ("Langkah di Bawah Langit Harapan")
   * Melodi mayor cerah dan bersemangat saat berlari bersama di padang bunga
   */
  tickCheerfulStep() {
    // Upbeat C Major / G Major progression: C -> G/B -> Am7 -> F -> G -> C
    const melody = [
      523.25, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 783.99, // Bar 1 (C)
      783.99, 880.00, 987.77, 783.99, 659.25, 587.33, 659.25, 783.99, // Bar 2 (G)
      880.00, 1046.50, 987.77, 880.00, 783.99, 659.25, 523.25, 659.25, // Bar 3 (Am - F)
      698.46, 783.99, 880.00, 987.77, 1046.50, 783.99, 1046.50, 0      // Bar 4 (F - G - C!)
    ];

    const bassLine = [
      261.63, 392.00, 329.63, 392.00, 261.63, 392.00, 329.63, 392.00,
      246.94, 392.00, 293.66, 392.00, 246.94, 392.00, 293.66, 392.00,
      220.00, 329.63, 261.63, 329.63, 174.61, 261.63, 220.00, 261.63,
      174.61, 261.63, 196.00, 293.66, 261.63, 329.63, 392.00, 523.25
    ];

    const idx = this.stepIndex % melody.length;
    const note = melody[idx];
    const bass = bassLine[idx];

    if (note > 0) {
      // Bright lead piano + bell harmonic
      this.playTone({
        freq: note,
        type: 'triangle',
        duration: 0.48,
        volume: 0.16,
        attack: 0.015
      });

      // Sparkle octave overtone on accented beats
      if (idx % 2 === 0) {
        this.playTone({
          freq: note * 2,
          type: 'sine',
          duration: 0.32,
          volume: 0.045,
          attack: 0.01
        });
      }
    }

    // Bouncy accompaniment bass
    if (bass > 0) {
      this.playTone({
        freq: bass,
        type: 'sine',
        duration: 0.35,
        volume: 0.14,
        attack: 0.02
      });
    }
  }

  playTone({ freq, type = 'sine', duration = 0.5, volume = 0.15, attack = 0.02, destination = null }) {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(destination || this.musicGain);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /**
   * Efek suara langkah kaki & kelopak bunga putih yang tersibak saat berlari
   */
  playFlowerRustle(speedRatio = 0.5) {
    if (!this.isInitialized || this.isMuted || !this.ctx) return;
    const now = performance.now();
    if (now - this.lastRustleTime < 140) return;
    this.lastRustleTime = now;

    // Gentle airy pentatonic chime + grass whisper
    const pentatonic = [1046.5, 1174.66, 1318.51, 1567.98, 1760.0];
    const freq = pentatonic[Math.floor(Math.random() * pentatonic.length)];
    this.playTone({
      freq,
      type: 'sine',
      duration: 0.25,
      volume: Math.min(0.06, 0.025 + speedRatio * 0.03),
      attack: 0.01,
      destination: this.sfxGain
    });
  }

  /**
   * Efek suara saat memilih respons dialog
   */
  playChoiceChime(kepekaanDelta) {
    if (!this.isInitialized) this.init();
    if (this.isMuted || !this.ctx) return;

    if (kepekaanDelta >= 15) {
      // Warm empathetic chord (Fmaj9 ascending)
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        setTimeout(() => {
          this.playTone({
            freq: f,
            type: 'triangle',
            duration: 0.7,
            volume: 0.14,
            attack: 0.02,
            destination: this.sfxGain
          });
        }, i * 65);
      });
    } else if (kepekaanDelta > 0) {
      [440.0, 523.25, 659.25].forEach((f, i) => {
        setTimeout(() => {
          this.playTone({
            freq: f,
            type: 'sine',
            duration: 0.55,
            volume: 0.12,
            attack: 0.02,
            destination: this.sfxGain
          });
        }, i * 70);
      });
    } else {
      // Defensive Tsun sting
      [392.0, 349.23].forEach((f, i) => {
        setTimeout(() => {
          this.playTone({
            freq: f,
            type: 'triangle',
            duration: 0.4,
            volume: 0.11,
            attack: 0.01,
            destination: this.sfxGain
          });
        }, i * 90);
      });
    }
  }

  playLensChime() {
    if (!this.isInitialized) this.init();
    if (this.isMuted || !this.ctx) return;
    [587.33, 783.99, 987.77, 1174.66].forEach((f, i) => {
      setTimeout(() => {
        this.playTone({
          freq: f,
          type: 'sine',
          duration: 0.5,
          volume: 0.09,
          attack: 0.015,
          destination: this.sfxGain
        });
      }, i * 50);
    });
  }

  playResolutionFanfare() {
    if (!this.isInitialized || this.isMuted || !this.ctx) return;
    const fanfare = [523.25, 659.25, 783.99, 987.77, 1046.50, 1318.51];
    fanfare.forEach((f, i) => {
      setTimeout(() => {
        this.playTone({
          freq: f,
          type: 'triangle',
          duration: 1.1,
          volume: 0.16,
          attack: 0.02,
          destination: this.sfxGain
        });
      }, i * 85);
    });
  }

  playJumpSound() {
    if (!this.isInitialized || this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(290, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.18);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  playCollectChime() {
    if (!this.isInitialized) this.init();
    if (this.isMuted || !this.ctx) return;
    [659.25, 880.0, 1174.66, 1318.51].forEach((f, i) => {
      setTimeout(() => {
        this.playTone({
          freq: f,
          type: 'triangle',
          duration: 0.45,
          volume: 0.12,
          attack: 0.01,
          destination: this.sfxGain
        });
      }, i * 48);
    });
  }

  playTypeTick(pitchOffset = 0) {
    if (!this.isInitialized || this.isMuted || !this.ctx) return;
    this.playTone({
      freq: 640 + pitchOffset,
      type: 'sine',
      duration: 0.045,
      volume: 0.028,
      attack: 0.005,
      destination: this.sfxGain
    });
  }
}

window.AudioEngine = AudioEngine;
