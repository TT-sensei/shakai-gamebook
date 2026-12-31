import { createAudio } from './localAudio';
import type { StageId } from './types';
import { loadBgmPreference, saveBgmPreference } from './storage';

// Warm gentle pentatonic loops for rice seasons & upbeat bright workshop loops for car stages
const STAGE_MELODIES: Record<StageId, number[]> = {
  spring: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0, 523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 0],
  summer: [587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33, 0],
  autumn: [440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0, 392.0, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, 0],
  post: [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 523.25, 587.33, 659.25, 783.99, 587.33, 523.25, 440.0, 523.25, 0],
  planning: [523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 523.25, 0],
  press: [587.33, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 0],
  welding: [659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33, 659.25, 523.25, 0],
  painting: [523.25, 587.33, 659.25, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 587.33, 0],
  assembly: [523.25, 659.25, 587.33, 783.99, 659.25, 880.0, 783.99, 659.25, 523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 0],
  inspection: [587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 587.33, 0],
  shipping: [523.25, 659.25, 783.99, 1046.5, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 783.99, 880.0, 1046.5, 783.99, 659.25, 0],
  gathering: [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 0],
  meeting: [587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 783.99, 880.0, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 0],
  reporting: [659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 0],
  checking: [523.25, 587.33, 659.25, 587.33, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 0],
  selecting: [587.33, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 0],
  editing: [523.25, 659.25, 587.33, 783.99, 659.25, 880.0, 783.99, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 587.33, 0],
  broadcasting: [659.25, 783.99, 1046.5, 880.0, 783.99, 1046.5, 880.0, 783.99, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1046.5, 880.0, 0],
  log_confirm: [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 523.25, 0],
  log_method: [587.33, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 0],
  log_combine: [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 1046.5, 880.0, 783.99, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 0],
  log_hub: [587.33, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 0],
  log_deliver: [523.25, 659.25, 783.99, 1046.5, 880.0, 1046.5, 1174.66, 1046.5, 880.0, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 0],
  dis_know: [440.0, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, 0],
  dis_prepare: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 0],
  dis_act: [587.33, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 0],
  dis_help: [523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 523.25, 0],
  fish_sea: [523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 659.25, 0],
  fish_catch_grow: [587.33, 659.25, 783.99, 659.25, 880.0, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 659.25, 523.25, 0],
  fish_release: [523.25, 587.33, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 0],
  fish_deliver: [659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 880.0, 1046.5, 1174.66, 1046.5, 880.0, 783.99, 880.0, 783.99, 659.25, 0],
  for_know: [440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, 440.0, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0, 0],
  for_grow: [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 0],
  for_use: [587.33, 659.25, 783.99, 659.25, 783.99, 880.0, 783.99, 659.25, 523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 0],
  for_connect: [523.25, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 0],
  env_pollution: [523.25, 587.33, 659.25, 587.33, 523.25, 440.0, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 523.25, 0],
  env_protect: [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 587.33, 523.25, 0],
  env_daily: [587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 0],
  env_future: [523.25, 659.25, 783.99, 1046.5, 880.0, 1046.5, 1174.66, 1046.5, 880.0, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 0],
  trade_port: [523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 587.33, 0],
  trade_import: [587.33, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 880.0, 783.99, 659.25, 523.25, 0],
  trade_export: [659.25, 783.99, 880.0, 1046.5, 880.0, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 783.99, 880.0, 783.99, 659.25, 0],
  trade_future: [523.25, 659.25, 783.99, 1046.5, 880.0, 1046.5, 1174.66, 1046.5, 880.0, 783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 0],
};

const BASS_NOTES: Record<StageId, number[]> = {
  spring: [261.63, 196.0, 220.0, 196.0],
  summer: [293.66, 220.0, 261.63, 196.0],
  autumn: [220.0, 196.0, 174.61, 196.0],
  post: [261.63, 220.0, 196.0, 261.63],
  planning: [261.63, 220.0, 174.61, 196.0],
  press: [293.66, 220.0, 196.0, 261.63],
  welding: [261.63, 196.0, 220.0, 261.63],
  painting: [261.63, 220.0, 196.0, 174.61],
  assembly: [261.63, 196.0, 220.0, 196.0],
  inspection: [293.66, 220.0, 261.63, 196.0],
  shipping: [261.63, 220.0, 196.0, 261.63],
  gathering: [261.63, 220.0, 196.0, 261.63],
  meeting: [293.66, 220.0, 261.63, 196.0],
  reporting: [261.63, 196.0, 220.0, 261.63],
  checking: [220.0, 196.0, 261.63, 196.0],
  selecting: [261.63, 220.0, 174.61, 196.0],
  editing: [293.66, 220.0, 196.0, 261.63],
  broadcasting: [261.63, 196.0, 220.0, 261.63],
  log_confirm: [261.63, 220.0, 196.0, 261.63],
  log_method: [293.66, 220.0, 261.63, 196.0],
  log_combine: [261.63, 196.0, 220.0, 261.63],
  log_hub: [293.66, 220.0, 196.0, 261.63],
  log_deliver: [261.63, 220.0, 196.0, 261.63],
  dis_know: [220.0, 196.0, 174.61, 196.0],
  dis_prepare: [261.63, 220.0, 196.0, 261.63],
  dis_act: [293.66, 220.0, 196.0, 220.0],
  dis_help: [261.63, 220.0, 196.0, 261.63],
  fish_sea: [261.63, 196.0, 220.0, 261.63],
  fish_catch_grow: [293.66, 220.0, 261.63, 196.0],
  fish_release: [261.63, 220.0, 174.61, 196.0],
  fish_deliver: [261.63, 220.0, 196.0, 261.63],
  for_know: [220.0, 196.0, 174.61, 196.0],
  for_grow: [261.63, 196.0, 220.0, 196.0],
  for_use: [293.66, 220.0, 196.0, 261.63],
  for_connect: [261.63, 220.0, 196.0, 261.63],
  env_pollution: [220.0, 196.0, 261.63, 196.0],
  env_protect: [261.63, 220.0, 196.0, 261.63],
  env_daily: [293.66, 220.0, 261.63, 196.0],
  env_future: [261.63, 220.0, 196.0, 261.63],
  trade_port: [261.63, 196.0, 220.0, 261.63],
  trade_import: [293.66, 220.0, 261.63, 196.0],
  trade_export: [261.63, 220.0, 196.0, 261.63],
  trade_future: [261.63, 220.0, 196.0, 261.63],
};

export class GameAudio {
  private kit = createAudio({
    bgmVolume: 0.26,
    sfxVolume: 0.5,
    muted: false,
    muteStorageKey: 'kome_gamebook_kit_mute',
  });
  private muted = loadBgmPreference();
  private unlocked = false;
  private bgmTimer: number | null = null;
  private step = 0;
  private stage: StageId = 'spring';

  public isSoundEnabled(): boolean {
    return !this.muted;
  }

  public isBgmEnabled(): boolean {
    return !this.muted;
  }

  public unlock(): void {
    if (this.unlocked) return;
    this.kit.unlock();
    this.unlocked = true;
    if (!this.muted) {
      this.startBgmLoop();
    }
  }

  public setSeason(stage: StageId): void {
    this.stage = stage;
  }

  public toggleMute(): boolean {
    this.unlock();
    this.muted = !this.muted;
    saveBgmPreference(this.muted);
    if (this.muted) {
      this.stopBgmLoop();
    } else {
      this.startBgmLoop();
      this.playClick();
    }
    return !this.muted;
  }

  public toggleBgm(): boolean {
    return this.toggleMute();
  }

  private getCtxAndGain(bus: 'bgm' | 'sfx'): { ctx: AudioContext; gain: GainNode } | null {
    const ctx = this.kit.context;
    const gain = bus === 'bgm' ? this.kit.bgmGain : this.kit.sfxGain;
    if (!ctx || !gain) return null;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    return { ctx, gain };
  }

  private startBgmLoop(): void {
    if (this.bgmTimer !== null) return;
    const tick = () => {
      if (this.muted || !this.unlocked) return;
      this.playBgmStep();
      this.step = (this.step + 1) % 16;
    };
    tick();
    this.bgmTimer = window.setInterval(tick, 460);
  }

  private stopBgmLoop(): void {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private playBgmStep(): void {
    const pair = this.getCtxAndGain('bgm');
    if (!pair) return;
    const { ctx, gain } = pair;
    const now = ctx.currentTime;

    const melody = STAGE_MELODIES[this.stage] ?? STAGE_MELODIES.spring;
    const freq = melody[this.step % melody.length];

    if (freq > 0) {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.13, now + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0008, now + 0.44);

      osc.connect(env);
      env.connect(gain);
      osc.start(now);
      osc.stop(now + 0.46);
    }

    if (this.step % 4 === 0) {
      const bassArr = BASS_NOTES[this.stage] ?? BASS_NOTES.spring;
      const bassFreq = bassArr[Math.floor(this.step / 4) % bassArr.length];
      const bassOsc = ctx.createOscillator();
      const bassEnv = ctx.createGain();
      bassOsc.type = 'sine';
      bassOsc.frequency.setValueAtTime(bassFreq, now);

      bassEnv.gain.setValueAtTime(0.0001, now);
      bassEnv.gain.linearRampToValueAtTime(0.085, now + 0.08);
      bassEnv.gain.exponentialRampToValueAtTime(0.0008, now + 1.55);

      bassOsc.connect(bassEnv);
      bassEnv.connect(gain);
      bassOsc.start(now);
      bassOsc.stop(now + 1.6);
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    delay = 0,
    endFreq?: number
  ): void {
    if (this.muted) return;
    this.unlock();
    const pair = this.getCtxAndGain('sfx');
    if (!pair) return;
    const { ctx, gain } = pair;
    const t0 = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t0 + duration);
    }

    env.gain.setValueAtTime(0.0001, t0);
    env.gain.linearRampToValueAtTime(volume, t0 + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0008, t0 + duration);

    osc.connect(env);
    env.connect(gain);
    osc.start(t0);
    osc.stop(t0 + duration + 0.025);
  }

  public playClick(): void {
    this.playTone(580, 0.055, 'triangle', 0.24, 0, 780);
    this.playTone(1160, 0.04, 'sine', 0.1, 0.012, 1320);
  }

  public playChoiceConfirm(): void {
    this.playTone(659.25, 0.07, 'triangle', 0.24, 0, 720);
    this.playTone(987.77, 0.11, 'sine', 0.2, 0.055, 1046.5);
  }

  public playStatUp(): void {
    this.playTone(523.25, 0.13, 'triangle', 0.24, 0);
    this.playTone(659.25, 0.15, 'triangle', 0.25, 0.075);
    this.playTone(783.99, 0.18, 'triangle', 0.24, 0.15);
    this.playTone(1046.5, 0.3, 'sine', 0.22, 0.22);
    this.playTone(1318.5, 0.26, 'sine', 0.12, 0.25);
  }

  public playStatMixed(): void {
    this.playTone(587.33, 0.12, 'triangle', 0.22, 0);
    this.playTone(739.99, 0.12, 'sine', 0.18, 0.08);
    this.playTone(523.25, 0.2, 'triangle', 0.2, 0.16, 493.88);
  }

  public playStatDown(): void {
    this.playTone(440.0, 0.14, 'sawtooth', 0.11, 0, 392.0);
    this.playTone(440.0, 0.16, 'triangle', 0.22, 0, 370.0);
    this.playTone(329.63, 0.28, 'triangle', 0.22, 0.12, 277.18);
  }

  public playDangerAlert(): void {
    this.playTone(740, 0.09, 'square', 0.08, 0.32, 680);
    this.playTone(740, 0.12, 'square', 0.08, 0.44, 640);
  }

  public playSeasonChange(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.22, 'triangle', 0.2, i * 0.075);
    });
    this.playTone(783.99, 0.36, 'sine', 0.16, 0.23);
    this.playTone(1046.5, 0.4, 'sine', 0.18, 0.23);
  }

  public playRandomEvent(): void {
    this.playTone(493.88, 0.08, 'square', 0.1, 0);
    this.playTone(587.33, 0.08, 'square', 0.1, 0.07);
    this.playTone(739.99, 0.1, 'triangle', 0.24, 0.14);
    this.playTone(987.77, 0.28, 'triangle', 0.26, 0.22, 932.33);
    this.playTone(493.88, 0.28, 'sine', 0.18, 0.22);
  }

  public playEndingFanfare(): void {
    const melody = [
      { f: 523.25, d: 0.14, t: 0.0 },
      { f: 659.25, d: 0.14, t: 0.11 },
      { f: 783.99, d: 0.14, t: 0.22 },
      { f: 1046.5, d: 0.22, t: 0.33 },
      { f: 880.0, d: 0.14, t: 0.52 },
      { f: 1046.5, d: 0.55, t: 0.65 },
    ];
    for (const m of melody) {
      this.playTone(m.f, m.d, 'triangle', 0.24, m.t);
    }
    this.playTone(523.25, 0.6, 'sine', 0.16, 0.65);
    this.playTone(659.25, 0.6, 'sine', 0.16, 0.65);
    this.playTone(783.99, 0.6, 'sine', 0.16, 0.65);
    this.playTone(1318.5, 0.5, 'sine', 0.12, 0.72);
  }

  public playGameOver(): void {
    const notes = [440.0, 392.0, 349.23, 293.66];
    notes.forEach((n, i) => {
      this.playTone(n, 0.34, 'triangle', 0.2, i * 0.15);
      this.playTone(n * 0.5, 0.34, 'sine', 0.12, i * 0.15);
    });
  }
}
