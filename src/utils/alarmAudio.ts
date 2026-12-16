import { RingtoneId } from '../types';

export const RINGTONE_IDS: RingtoneId[] = [
  'radar',
  'reflection',
  'chimes',
  'beacon',
  'apex',
  'silk',
];

class AlarmAudioEngine {
  private ctx: AudioContext | null = null;
  private loopTimer: number | null = null;
  private previewTimer: number | null = null;
  private activeNodes: Set<AudioNode> = new Set();

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /** Call during a direct user click (e.g. "Lock Apps") so iOS/Safari unlocks audio before timer ends */
  public unlock(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.01);
    } catch {
      // ignore unlock errors
    }
  }

  public stop(): void {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.previewTimer !== null) {
      window.clearTimeout(this.previewTimer);
      this.previewTimer = null;
    }
    this.activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // node may already have stopped
      }
    });
    this.activeNodes.clear();
  }

  private playTone(
    ctx: AudioContext,
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    peakGain: number,
    attack = 0.012
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    this.activeNodes.add(osc);
    this.activeNodes.add(gain);

    osc.onended = () => {
      this.activeNodes.delete(osc);
      this.activeNodes.delete(gain);
    };

    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  private triggerPattern(id: RingtoneId): number {
    const ctx = this.getContext();
    if (!ctx) return 1800;
    const now = ctx.currentTime + 0.03;

    switch (id) {
      case 'radar': {
        // Classic urgent iPhone Radar-inspired repeating triad burst
        const pulses = [0, 0.16, 0.32, 0.64, 0.8, 0.96];
        pulses.forEach((offset, idx) => {
          const base = idx % 3 === 2 ? 1174.66 : 987.77; // D6 / B5
          this.playTone(ctx, base, now + offset, 0.13, 'triangle', 0.22, 0.008);
          this.playTone(ctx, base * 1.5, now + offset, 0.11, 'sine', 0.08, 0.008);
        });
        return 1700;
      }

      case 'reflection': {
        // Modern iPhone Reflection-style bright crystalline arpeggio
        const notes = [
          { f: 659.25, t: 0.0, d: 0.32 }, // E5
          { f: 783.99, t: 0.15, d: 0.32 }, // G5
          { f: 987.77, t: 0.3, d: 0.35 }, // B5
          { f: 1318.51, t: 0.45, d: 0.45 }, // E6
          { f: 987.77, t: 0.72, d: 0.32 }, // B5
          { f: 1174.66, t: 0.88, d: 0.5 }, // D6
        ];
        notes.forEach(({ f, t, d }) => {
          this.playTone(ctx, f, now + t, d, 'sine', 0.2, 0.01);
          this.playTone(ctx, f * 2, now + t, d * 0.65, 'sine', 0.05, 0.008);
        });
        return 1850;
      }

      case 'chimes': {
        // Shimmering open-fifth wind chimes
        const notes = [
          { f: 523.25, t: 0.0, d: 0.85 }, // C5
          { f: 783.99, t: 0.18, d: 0.85 }, // G5
          { f: 1046.5, t: 0.36, d: 0.95 }, // C6
          { f: 1174.66, t: 0.62, d: 0.9 }, // D6
          { f: 1567.98, t: 0.85, d: 1.0 }, // G6
        ];
        notes.forEach(({ f, t, d }) => {
          this.playTone(ctx, f, now + t, d, 'sine', 0.16, 0.018);
          this.playTone(ctx, f * 2.01, now + t, d * 0.5, 'sine', 0.04, 0.015);
        });
        return 2100;
      }

      case 'beacon': {
        // Focused rhythmic sonar dual-tone beacon
        const hits = [0.0, 0.28, 0.85, 1.13];
        hits.forEach((t, i) => {
          const f = i % 2 === 0 ? 740.0 : 880.0; // F#5 -> A5
          this.playTone(ctx, f, now + t, 0.24, 'sine', 0.22, 0.01);
          this.playTone(ctx, f * 0.5, now + t, 0.22, 'triangle', 0.09, 0.01);
        });
        return 1900;
      }

      case 'apex': {
        // Crisp staccato upward electronic bell cadence
        const seq = [880, 1108.73, 1318.51, 1760, 1318.51, 1760];
        seq.forEach((f, i) => {
          this.playTone(ctx, f, now + i * 0.14, 0.16, 'triangle', 0.18, 0.006);
        });
        return 1600;
      }

      case 'silk': {
        // Gentle floating major-9 chord swell
        const chord1 = [392.0, 493.88, 587.33, 739.99]; // Gmaj7
        const chord2 = [440.0, 554.37, 659.25, 880.0]; // A
        chord1.forEach((f, idx) => {
          this.playTone(ctx, f, now + idx * 0.07, 1.05, 'sine', 0.1, 0.12);
        });
        chord2.forEach((f, idx) => {
          this.playTone(ctx, f, now + 0.9 + idx * 0.07, 1.1, 'sine', 0.1, 0.12);
        });
        return 2300;
      }
    }
  }

  public preview(id: RingtoneId, onEnd?: () => void): void {
    this.stop();
    const durationMs = this.triggerPattern(id);
    this.previewTimer = window.setTimeout(() => {
      this.previewTimer = null;
      onEnd?.();
    }, durationMs);
  }

  public startAlarmLoop(id: RingtoneId): void {
    this.stop();
    const cycleMs = this.triggerPattern(id);
    this.loopTimer = window.setInterval(() => {
      this.triggerPattern(id);
    }, cycleMs + 220);
  }

  /** Urgent alert sound when user leaves tab / loses focus during an active lock */
  public playDistractionAlert(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    // Three sharp urgent high-low attention pulses
    const bursts = [
      { f: 1046.5, t: 0.0, d: 0.14 },
      { f: 783.99, t: 0.16, d: 0.14 },
      { f: 1046.5, t: 0.34, d: 0.14 },
      { f: 783.99, t: 0.5, d: 0.18 },
    ];
    bursts.forEach(({ f, t, d }) => {
      this.playTone(ctx, f, now + t, d, 'sawtooth', 0.14, 0.006);
      this.playTone(ctx, f * 1.5, now + t, d * 0.8, 'triangle', 0.08, 0.006);
    });
  }

  /** Crisp muted double-thud when tapping a blocked app inside the phone simulator */
  public playBlockedTap(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime + 0.01;
    this.playTone(ctx, 260, now, 0.09, 'triangle', 0.16, 0.005);
    this.playTone(ctx, 195, now + 0.09, 0.11, 'triangle', 0.14, 0.005);
  }
}

export const alarmAudio = new AlarmAudioEngine();
