import type { StageId } from '../types';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  alpha: number;
  phase: number;
}

interface FxParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  size: number;
  rot: number;
  vrot: number;
  color: string;
  shape: 'confetti' | 'star' | 'circle';
  life: number;
  maxLife: number;
  wobble: number;
  wobbleSpeed: number;
}

const CONFETTI_COLORS = [
  '#f59e0b',
  '#22c55e',
  '#38bdf8',
  '#f472b6',
  '#facc15',
  '#fb7185',
  '#a78bfa',
];

const CAR_STAGE_COLORS: Partial<Record<StageId, string[]>> = {
  planning: ['#38bdf8', '#60a5fa', '#818cf8'],
  press: ['#3b82f6', '#64748b', '#38bdf8'],
  welding: ['#f59e0b', '#fb923c', '#fde047'],
  painting: ['#ec4899', '#38bdf8', '#a78bfa'],
  assembly: ['#0ea5e9', '#14b8a6', '#f59e0b'],
  inspection: ['#10b981', '#38bdf8', '#86efac'],
  shipping: ['#0284c7', '#38bdf8', '#fbbf24'],
  gathering: ['#0ea5e9', '#38bdf8', '#f59e0b'],
  meeting: ['#6366f1', '#818cf8', '#38bdf8'],
  reporting: ['#f97316', '#fb923c', '#38bdf8'],
  checking: ['#0284c7', '#14b8a6', '#6366f1'],
  selecting: ['#ec4899', '#f59e0b', '#38bdf8'],
  editing: ['#ea580c', '#f59e0b', '#6366f1'],
  broadcasting: ['#e11d48', '#f97316', '#facc15'],
  log_confirm: ['#0d9488', '#14b8a6', '#f59e0b'],
  log_method: ['#0284c7', '#0d9488', '#38bdf8'],
  log_combine: ['#0891b2', '#10b981', '#60a5fa'],
  log_hub: ['#0d9488', '#6366f1', '#f59e0b'],
  log_deliver: ['#14b8a6', '#22c55e', '#fbbf24'],
  dis_know: ['#7c3aed', '#8b5cf6', '#38bdf8'],
  dis_prepare: ['#6d28d9', '#0ea5e9', '#a78bfa'],
  dis_act: ['#ea580c', '#f59e0b', '#7c3aed'],
  dis_help: ['#db2777', '#8b5cf6', '#22c55e'],
  fish_sea: ['#0284c7', '#38bdf8', '#7dd3fc'],
  fish_catch_grow: ['#0891b2', '#22d3ee', '#34d399'],
  fish_release: ['#0ea5e9', '#14b8a6', '#a5f3fc'],
  fish_deliver: ['#0284c7', '#06b6d4', '#fbbf24'],
  for_know: ['#15803d', '#22c55e', '#86efac'],
  for_grow: ['#16a34a', '#4ade80', '#bef264'],
  for_use: ['#d97706', '#15803d', '#fbbf24'],
  for_connect: ['#0d9488', '#22c55e', '#facc15'],
  env_pollution: ['#0ea5e9', '#10b981', '#38bdf8'],
  env_protect: ['#10b981', '#06b6d4', '#34d399'],
  env_daily: ['#22c55e', '#84cc16', '#38bdf8'],
  env_future: ['#059669', '#0ea5e9', '#facc15'],
  trade_port: ['#0284c7', '#38bdf8', '#f59e0b'],
  trade_import: ['#0891b2', '#60a5fa', '#fbbf24'],
  trade_export: ['#2563eb', '#38bdf8', '#14b8a6'],
  trade_future: ['#0284c7', '#10b981', '#facc15'],
};

export class AmbientCanvas {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private fxCanvas: HTMLCanvasElement | null;
  private fxCtx: CanvasRenderingContext2D | null;
  private particles: Particle[] = [];
  private fxParticles: FxParticle[] = [];
  private stage: StageId = 'spring';
  private weather: 'normal' | 'rain' | 'wind' = 'normal';
  private celebrating = false;
  private celebrateSpawnAcc = 0;
  private width = 1280;
  private height = 720;
  private rafId: number | null = null;
  private lastTs = 0;
  private paused = false;

  constructor(canvas: HTMLCanvasElement, fxCanvas: HTMLCanvasElement | null = null) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('2D context unavailable');
    }
    this.ctx = ctx;
    this.fxCanvas = fxCanvas;
    this.fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;
    this.resize();
    this.seedParticles();
    window.addEventListener('resize', this.resize);
  }

  private resize = (): void => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (this.fxCanvas && this.fxCtx) {
      this.fxCanvas.width = Math.round(this.width * dpr);
      this.fxCanvas.height = Math.round(this.height * dpr);
      this.fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  };

  public setTheme(stage: StageId, weather: 'normal' | 'rain' | 'wind' = 'normal'): void {
    const changed = this.stage !== stage || this.weather !== weather;
    this.stage = stage;
    this.weather = weather;
    if (changed) {
      this.seedParticles();
    }
  }

  public setCelebration(active: boolean): void {
    if (this.celebrating === active) return;
    this.celebrating = active;
    if (active) {
      this.celebrateSpawnAcc = 0;
      this.spawnConfettiWave(55, true);
    } else {
      this.fxParticles = this.fxParticles.filter((p) => p.shape !== 'confetti');
    }
  }

  public triggerStatBurst(kind: 'up' | 'down' | 'mixed', originX?: number, originY?: number): void {
    if (!this.fxCtx) return;
    const cx = originX ?? this.width * 0.52;
    const cy = originY ?? 48;
    const count = kind === 'up' ? 22 : kind === 'mixed' ? 16 : 12;
    const palette =
      kind === 'up'
        ? ['#22c55e', '#facc15', '#4ade80', '#fbbf24']
        : kind === 'mixed'
          ? ['#22c55e', '#f59e0b', '#38bdf8']
          : ['#f97316', '#ef4444', '#fb923c'];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = kind === 'up' ? 90 + Math.random() * 140 : 65 + Math.random() * 95;
      this.fxParticles.push({
        x: cx + (Math.random() - 0.5) * 140,
        y: cy + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (kind === 'up' ? 40 : 10),
        gravity: kind === 'up' ? 210 : 280,
        size: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 7,
        color: palette[i % palette.length],
        shape: kind === 'up' ? 'star' : 'circle',
        life: 0,
        maxLife: 0.65 + Math.random() * 0.4,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 4 + Math.random() * 3,
      });
    }
    this.capFxParticles();
  }

  public triggerBannerSparkle(stage: StageId, isEvent = false): void {
    if (!this.fxCtx) return;
    const carPalette = CAR_STAGE_COLORS[stage];
    const palette = isEvent
      ? ['#ef4444', '#f59e0b', '#fde047']
      : carPalette
        ? carPalette
        : stage === 'spring'
          ? ['#f472b6', '#fbcfe8', '#4ade80']
          : stage === 'summer'
            ? ['#38bdf8', '#22c55e', '#fde047']
            : stage === 'autumn'
              ? ['#f59e0b', '#fbbf24', '#fb923c']
              : ['#eab308', '#f59e0b', '#fef08a'];

    const count = isEvent ? 26 : 20;
    for (let i = 0; i < count; i++) {
      const fromLeft = i % 2 === 0;
      this.fxParticles.push({
        x: fromLeft ? this.width * 0.2 : this.width * 0.8,
        y: this.height * 0.42 + (Math.random() - 0.5) * 60,
        vx: (fromLeft ? 1 : -1) * (120 + Math.random() * 200),
        vy: -90 + Math.random() * 140,
        gravity: 220,
        size: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 8,
        color: palette[i % palette.length],
        shape: 'star',
        life: 0,
        maxLife: 0.8 + Math.random() * 0.45,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 5,
      });
    }
    this.capFxParticles();
  }

  private spawnConfettiWave(count: number, burstFromTop: boolean): void {
    const w = Math.max(this.width, 320);
    for (let i = 0; i < count; i++) {
      const isSparkle = i % 5 === 0;
      this.fxParticles.push({
        x: Math.random() * w,
        y: burstFromTop ? -10 - Math.random() * 120 : -15,
        vx: (Math.random() - 0.5) * 70,
        vy: 75 + Math.random() * 110,
        gravity: 32,
        size: isSparkle ? 6 + Math.random() * 5 : 7 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 6,
        color: isSparkle ? '#facc15' : CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        shape: isSparkle ? 'star' : 'confetti',
        life: 0,
        maxLife: 4.5 + Math.random() * 2.5,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 3 + Math.random() * 3,
      });
    }
    this.capFxParticles();
  }

  private capFxParticles(): void {
    if (this.fxParticles.length > 140) {
      this.fxParticles.splice(0, this.fxParticles.length - 140);
    }
  }

  private isUpwardFloatStage(): boolean {
    return (
      this.stage === 'summer' ||
      this.stage === 'planning' ||
      this.stage === 'press' ||
      this.stage === 'welding' ||
      this.stage === 'painting' ||
      this.stage === 'assembly' ||
      this.stage === 'inspection' ||
      this.stage === 'shipping' ||
      this.stage === 'gathering' ||
      this.stage === 'meeting' ||
      this.stage === 'reporting' ||
      this.stage === 'checking' ||
      this.stage === 'selecting' ||
      this.stage === 'editing' ||
      this.stage === 'broadcasting' ||
      this.stage === 'log_confirm' ||
      this.stage === 'log_method' ||
      this.stage === 'log_combine' ||
      this.stage === 'log_hub' ||
      this.stage === 'log_deliver' ||
      this.stage === 'dis_know' ||
      this.stage === 'dis_prepare' ||
      this.stage === 'dis_act' ||
      this.stage === 'dis_help' ||
      this.stage === 'fish_sea' ||
      this.stage === 'fish_catch_grow' ||
      this.stage === 'fish_release' ||
      this.stage === 'fish_deliver' ||
      this.stage === 'for_know' ||
      this.stage === 'for_grow' ||
      this.stage === 'for_use' ||
      this.stage === 'for_connect' ||
      this.stage === 'env_pollution' ||
      this.stage === 'env_protect' ||
      this.stage === 'env_daily' ||
      this.stage === 'env_future'
    );
  }

  private seedParticles(): void {
    const count = this.weather === 'rain' ? 32 : 18;
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push(this.makeParticle(true));
    }
  }

  private makeParticle(randomY: boolean): Particle {
    const w = Math.max(this.width, 320);
    const h = Math.max(this.height, 320);
    if (this.weather === 'rain') {
      return {
        x: Math.random() * (w + 120) - 60,
        y: randomY ? Math.random() * h : -20,
        vx: -70 - Math.random() * 40,
        vy: 380 + Math.random() * 140,
        size: 10 + Math.random() * 8,
        rot: 0,
        vrot: 0,
        alpha: 0.25 + Math.random() * 0.25,
        phase: Math.random() * Math.PI * 2,
      };
    }
    if (this.weather === 'wind') {
      return {
        x: randomY ? Math.random() * w : w + 30,
        y: Math.random() * h,
        vx: -180 - Math.random() * 110,
        vy: 30 + Math.random() * 55,
        size: 6 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vrot: 2.5 + Math.random() * 3,
        alpha: 0.35 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
      };
    }
    const upward = this.isUpwardFloatStage();
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : upward ? h + 15 : -20,
      vx: upward ? (Math.random() - 0.5) * 16 : -14 - Math.random() * 18,
      vy: upward ? -12 - Math.random() * 16 : 18 + Math.random() * 20,
      size: 5 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 1.4,
      alpha: 0.24 + Math.random() * 0.24,
      phase: Math.random() * Math.PI * 2,
    };
  }

  public start(): void {
    if (this.rafId !== null) return;
    this.lastTs = performance.now();
    const loop = (ts: number) => {
      const dt = Math.min((ts - this.lastTs) / 1000, 0.05);
      this.lastTs = ts;
      if (!this.paused) {
        this.step(dt);
        this.draw();
      }
      this.rafId = window.requestAnimationFrame(loop);
    };
    this.rafId = window.requestAnimationFrame(loop);
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public step(dt: number): void {
    const w = this.width;
    const h = this.height;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.phase += dt * 1.8;
      p.x += (p.vx + Math.sin(p.phase) * 12) * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;

      const outOfBounds =
        p.y > h + 30 ||
        p.y < -40 ||
        p.x < -60 ||
        p.x > w + 60;
      if (outOfBounds) {
        const fresh = this.makeParticle(false);
        if (this.isUpwardFloatStage() && this.weather === 'normal') {
          fresh.y = h + 15;
        }
        this.particles[i] = fresh;
      }
    }

    if (this.celebrating) {
      this.celebrateSpawnAcc += dt;
      if (this.celebrateSpawnAcc >= 0.22) {
        this.celebrateSpawnAcc = 0;
        this.spawnConfettiWave(4, false);
      }
    }

    for (let i = this.fxParticles.length - 1; i >= 0; i--) {
      const fp = this.fxParticles[i];
      fp.life += dt;
      fp.wobble += fp.wobbleSpeed * dt;
      fp.vy += fp.gravity * dt;
      fp.x += (fp.vx + Math.sin(fp.wobble) * 24) * dt;
      fp.y += fp.vy * dt;
      fp.rot += fp.vrot * dt;

      if (fp.life >= fp.maxLife || fp.y > h + 40) {
        this.fxParticles.splice(i, 1);
      }
    }
  }

  private drawStar(ctx: CanvasRenderingContext2D, r: number): void {
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const aMid = a + Math.PI / 4;
      const x1 = Math.cos(a) * r;
      const y1 = Math.sin(a) * r;
      const x2 = Math.cos(aMid) * (r * 0.36);
      const y2 = Math.sin(aMid) * (r * 0.36);
      if (i === 0) ctx.moveTo(x1, y1);
      else ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
    }
    ctx.closePath();
    ctx.fill();
  }

  public draw(): void {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const carPalette = CAR_STAGE_COLORS[this.stage];

    for (let idx = 0; idx < this.particles.length; idx++) {
      const p = this.particles[idx];
      ctx.save();
      ctx.globalAlpha = p.alpha;
      if (this.weather === 'rain') {
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 4, p.y + p.size);
        ctx.stroke();
      } else if (carPalette) {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = carPalette[idx % carPalette.length];
        if (this.stage === 'welding' || this.stage === 'inspection') {
          this.drawStar(ctx, p.size * 0.72);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (this.stage === 'spring') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = '#f9a8d4';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.stage === 'summer') {
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.stage === 'autumn' || this.weather === 'wind') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.05, p.size * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (this.fxCtx) {
      const fctx = this.fxCtx;
      fctx.clearRect(0, 0, this.width, this.height);
      for (const fp of this.fxParticles) {
        const progress = fp.life / fp.maxLife;
        const alpha = progress > 0.72 ? Math.max(0, 1 - (progress - 0.72) / 0.28) : 0.92;
        fctx.save();
        fctx.globalAlpha = alpha;
        fctx.translate(fp.x, fp.y);
        fctx.rotate(fp.rot);
        fctx.fillStyle = fp.color;
        if (fp.shape === 'confetti') {
          const flutter = 0.45 + 0.55 * Math.abs(Math.cos(fp.wobble));
          fctx.fillRect(-fp.size * 0.5, -fp.size * 0.3 * flutter, fp.size, fp.size * 0.6 * flutter);
        } else if (fp.shape === 'star') {
          this.drawStar(fctx, fp.size);
        } else {
          fctx.beginPath();
          fctx.arc(0, 0, fp.size * 0.45, 0, Math.PI * 2);
          fctx.fill();
        }
        fctx.restore();
      }
    }
  }
}
