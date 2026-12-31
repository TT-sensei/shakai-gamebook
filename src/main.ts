import type {
  ActiveSaveData,
  ChoiceData,
  GameModeConfig,
  GameModeId,
  GuideId,
  GuideInfo,
  HistoryEntry,
  KaitoMood,
  ReviewQuizQuestion,
  SceneData,
  ScreenMode,
  StageId,
  StatDeltas,
  StatKey,
  StatsState,
} from './types';
import {
  GAME_MODE_ORDER,
  REVIEW_QUIZZES,
  STAT_INITIAL,
  STAT_MAX,
  STAT_MIN,
  UNIT_STUDY_SUMMARIES,
  getEnrichedChoiceTrivia,
  getEnrichedSceneMaterial,
  getModeConfig,
  getModeTriviaCatalog,
  getTriviaKey,
} from './books';
import {
  clearActiveSave,
  computeTotalScore,
  loadActiveSave,
  loadDiscoveredTrivia,
  loadPlayRecords,
  loadQuizRecord,
  recordCompletedRun,
  recordDiscoveredTrivia,
  recordQuizResult,
  saveActiveRun,
} from './storage';
import { GameAudio } from './audio';
import { renderMaterialCardHtml } from './ui/diagrams';
import { AmbientCanvas } from './ui/ambient';

interface CutinBanner {
  kind: 'season' | 'event';
  stage: StageId;
  badge: string;
  title: string;
  sub: string;
  epoch: number;
}

interface QuizAnswerEntry {
  questionIndex: number;
  selectedIndex: number;
  correct: boolean;
}

class SocialStudiesGamebook {
  private root: HTMLElement;
  private audio = new GameAudio();
  private ambient: AmbientCanvas;

  private gameMode: GameModeId = 'rice';
  private recordsModalMode: GameModeId = 'rice';
  private mode: ScreenMode = 'title';
  private phase: 'title' | 'choice' | 'result' | 'gameover' | 'ending' | 'quiz' = 'title';
  private queue: string[] = [];
  private currentIndex = 0;
  private stats: StatsState = getModeConfig('rice').createInitialStats();
  private prevStats: StatsState = getModeConfig('rice').createInitialStats();
  private selectedChoiceIndex: number | null = null;
  private lastDeltas: StatDeltas | null = null;
  private history: HistoryEntry[] = [];
  private failedStats: StatKey[] = [];
  private showRecordsModal = false;
  private showStudyModal = false;
  private studyModalMode: GameModeId = 'rice';
  private studyModalTab: 'study' | 'trivia' = 'study';
  private summaryTab: 'journey' | 'study' | 'trivia' = 'journey';
  private lastTriviaIsNew = false;
  private runDiscoveredTriviaKeys: string[] = [];
  private runRecorded = false;
  private animEpoch = 0;
  private isConfirmingChoice = false;
  private activeBanner: CutinBanner | null = null;
  private bannerTimer: number | null = null;

  private quizQuestions: ReviewQuizQuestion[] = [];
  private quizIndex = 0;
  private quizPhase: 'question' | 'feedback' | 'summary' = 'question';
  private quizSelectedIndex: number | null = null;
  private quizAnswers: QuizAnswerEntry[] = [];
  private quizRecorded = false;

  constructor(
    root: HTMLElement,
    ambientCanvas: HTMLCanvasElement,
    fxCanvas: HTMLCanvasElement | null
  ) {
    this.root = root;
    this.ambient = new AmbientCanvas(ambientCanvas, fxCanvas);
    this.ambient.start();

    this.bindGlobalEvents();
    this.registerGameHandle();
    this.render();
  }

  private getConfig(modeId: GameModeId = this.gameMode): GameModeConfig {
    return getModeConfig(modeId);
  }

  private bindGlobalEvents(): void {
    window.addEventListener(
      'pointerdown',
      () => {
        this.audio.unlock();
      },
      { passive: true }
    );

    window.addEventListener('keydown', (e) => {
      if (this.showRecordsModal || this.showStudyModal) {
        if (e.key === 'Escape') {
          this.showRecordsModal = false;
          this.showStudyModal = false;
          this.render();
        }
        return;
      }

      if (this.mode === 'title') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.startNewGame(this.gameMode);
        } else if (e.key === '1') {
          e.preventDefault();
          this.startNewGame('rice');
        } else if (e.key === '2') {
          e.preventDefault();
          this.startNewGame('car');
        } else if (e.key === '3') {
          e.preventDefault();
          this.startNewGame('news');
        } else if (e.key === '4') {
          e.preventDefault();
          this.startNewGame('logistics');
        } else if (e.key === '5') {
          e.preventDefault();
          this.startNewGame('disaster');
        } else if (e.key === '6') {
          e.preventDefault();
          this.startNewGame('fishery');
        } else if (e.key === '7') {
          e.preventDefault();
          this.startNewGame('forestry');
        } else if (e.key === '8') {
          e.preventDefault();
          this.startNewGame('environment');
        } else if (e.key === '9') {
          e.preventDefault();
          this.startNewGame('trade');
        }
        return;
      }

      if (this.mode === 'playing') {
        if (this.phase === 'choice') {
          if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
            e.preventDefault();
            this.handleChoiceClick(Number(e.key) - 1);
          }
        } else if (this.phase === 'result') {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.advanceScene();
          }
        }
        return;
      }

      if (this.mode === 'quiz') {
        if (this.quizPhase === 'question') {
          if (e.key === '1' || e.key === '2' || e.key === '3') {
            e.preventDefault();
            this.handleQuizAnswer(Number(e.key) - 1);
          }
        } else if (this.quizPhase === 'feedback') {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.advanceQuiz();
          }
        }
      }
    });
  }

  private registerGameHandle(): void {
    const self = this;
    window.game = {
      get state() {
        const cfg = self.getConfig();
        const currentScene = self.getCurrentScene();
        const minStat = Math.min(...cfg.statOrder.map((k) => self.stats[k] ?? 0));
        const screen: 'title' | 'playing' | 'gameover' =
          self.mode === 'title'
            ? 'title'
            : self.mode === 'playing' || self.mode === 'quiz'
              ? 'playing'
              : 'gameover';
        return {
          screen,
          gameMode: self.gameMode,
          mode: self.mode,
          phase: self.phase,
          score: computeTotalScore(self.stats, self.gameMode),
          lives: minStat,
          stats: { ...self.stats },
          sceneId: currentScene ? currentScene.id : null,
          stepIndex: self.currentIndex,
          totalSteps: self.queue.length,
          experiencedCount: self.history.length,
          player: { x: 0, y: 0 },
        };
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          self.ambient.step(dt);
        }
        self.ambient.draw();
      },
      pause() {
        self.ambient.setPaused(true);
      },
      resume() {
        self.ambient.setPaused(false);
      },
      startMode(gameMode: GameModeId) {
        self.startNewGame(gameMode);
      },
      startQuiz(gameMode?: GameModeId) {
        self.startReviewQuiz(gameMode ?? self.gameMode);
      },
    };
  }

  private getCurrentScene(): SceneData | null {
    if (
      this.mode !== 'playing' ||
      this.currentIndex < 0 ||
      this.currentIndex >= this.queue.length
    ) {
      return null;
    }
    try {
      return this.getConfig().resolveQueueEntry(this.queue[this.currentIndex]);
    } catch {
      return null;
    }
  }

  private getZeroStats(s: StatsState): StatKey[] {
    return this.getConfig().statOrder.filter((k) => (s[k] ?? 0) <= STAT_MIN);
  }

  private getDangerStats(s: StatsState): StatKey[] {
    return this.getConfig().statOrder.filter((k) => s[k] === 1);
  }

  private clearBanner(): void {
    if (this.bannerTimer !== null) {
      window.clearTimeout(this.bannerTimer);
      this.bannerTimer = null;
    }
    this.activeBanner = null;
  }

  private triggerStageBanner(stage: StageId): void {
    const cfg = this.getConfig();
    this.clearBanner();
    this.activeBanner = {
      kind: 'season',
      stage,
      badge: `${cfg.stageIcons[stage] ?? ''} ${cfg.stageBadgeTitle}`,
      title: `${cfg.stageLabels[stage] ?? stage}${cfg.stageChapterSuffix}`,
      sub: cfg.stageSubtitles[stage] ?? '',
      epoch: this.animEpoch,
    };
    this.ambient.triggerBannerSparkle(stage, false);
    this.bannerTimer = window.setTimeout(() => {
      this.activeBanner = null;
      this.bannerTimer = null;
      this.root.querySelector('.cutin-overlay')?.remove();
    }, 1550);
  }

  private triggerEventCutin(scene: SceneData): void {
    const cfg = this.getConfig();
    this.clearBanner();
    this.activeBanner = {
      kind: 'event',
      stage: scene.season,
      badge: '⚡ ハプニング発生！',
      title: scene.title,
      sub: `${scene.seasonLabel}${cfg.eventSubPrefix}`,
      epoch: this.animEpoch,
    };
    this.ambient.triggerBannerSparkle(scene.season, true);
    this.bannerTimer = window.setTimeout(() => {
      this.activeBanner = null;
      this.bannerTimer = null;
      this.root.querySelector('.cutin-overlay')?.remove();
    }, 1650);
  }

  private persistActive(): void {
    if (this.mode !== 'playing') return;
    const data: ActiveSaveData = {
      version: 1,
      gameMode: this.gameMode,
      savedAt: new Date().toLocaleDateString('ja-JP', {
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      queue: this.queue,
      currentIndex: this.currentIndex,
      phase: this.phase === 'result' ? 'result' : 'choice',
      selectedChoiceIndex: this.selectedChoiceIndex,
      stats: { ...this.stats },
      history: this.history,
      lastDeltas: this.lastDeltas,
    };
    saveActiveRun(data, this.gameMode);
  }

  private updateStageTheme(stage: StageId, sceneId?: string): void {
    const cfg = this.getConfig();
    document.body.className = `${cfg.themeClass} season-${stage}`;
    this.audio.setSeason(stage);
    if (
      sceneId === 'event_long_rain' ||
      sceneId === 'fish_event_weather' ||
      sceneId === 'for_event_rain'
    ) {
      this.ambient.setTheme(stage, 'rain');
    } else if (sceneId === 'event_typhoon') {
      this.ambient.setTheme(stage, 'wind');
    } else {
      this.ambient.setTheme(stage, 'normal');
    }
  }

  private startNewGame(modeId: GameModeId = this.gameMode): void {
    this.gameMode = modeId;
    const cfg = this.getConfig(modeId);
    this.audio.unlock();
    this.audio.playSeasonChange();
    this.ambient.setCelebration(false);
    this.isConfirmingChoice = false;
    this.queue = cfg.buildQueue();
    this.currentIndex = 0;
    this.stats = cfg.createInitialStats();
    this.prevStats = cfg.createInitialStats();
    this.selectedChoiceIndex = null;
    this.lastDeltas = null;
    this.history = [];
    this.failedStats = [];
    this.summaryTab = 'journey';
    this.lastTriviaIsNew = false;
    this.runDiscoveredTriviaKeys = [];
    this.showStudyModal = false;
    this.runRecorded = false;
    this.mode = 'playing';
    this.phase = 'choice';
    this.animEpoch += 1;

    const first = this.getCurrentScene();
    if (first) {
      this.updateStageTheme(first.season, first.id);
      this.triggerStageBanner(first.season);
    }
    this.persistActive();
    this.render();
  }

  private resumeSavedGame(modeId: GameModeId = this.gameMode): void {
    this.gameMode = modeId;
    const saved = loadActiveSave(modeId);
    if (!saved) {
      this.startNewGame(modeId);
      return;
    }
    this.audio.unlock();
    this.audio.playClick();
    this.ambient.setCelebration(false);
    this.clearBanner();
    this.isConfirmingChoice = false;
    this.queue = saved.queue;
    this.currentIndex = Math.min(saved.currentIndex, saved.queue.length - 1);
    this.stats = { ...saved.stats };
    this.prevStats = { ...saved.stats };
    this.selectedChoiceIndex = saved.selectedChoiceIndex;
    this.lastDeltas = saved.lastDeltas;
    this.history = saved.history ?? [];
    this.failedStats = this.getZeroStats(this.stats);
    this.summaryTab = 'journey';
    this.lastTriviaIsNew = false;
    this.runDiscoveredTriviaKeys = [];
    this.showStudyModal = false;
    this.runRecorded = false;
    this.mode = 'playing';
    this.phase = saved.phase === 'result' ? 'result' : 'choice';
    this.animEpoch += 1;

    const scene = this.getCurrentScene();
    if (scene) {
      this.updateStageTheme(scene.season, scene.id);
    }
    this.render();
  }

  private handleChoiceClick(choiceIdx: number): void {
    if (this.mode !== 'playing' || this.phase !== 'choice' || this.isConfirmingChoice) return;
    const btn = this.root.querySelector<HTMLButtonElement>(
      `.choice-btn[data-index="${choiceIdx}"]`
    );
    this.audio.unlock();
    this.audio.playChoiceConfirm();
    if (btn) {
      this.isConfirmingChoice = true;
      btn.classList.add('choice-pressed');
      window.setTimeout(() => {
        this.isConfirmingChoice = false;
        this.selectChoice(choiceIdx);
      }, 95);
    } else {
      this.selectChoice(choiceIdx);
    }
  }

  private selectChoice(choiceIdx: number): void {
    if (this.mode !== 'playing' || this.phase !== 'choice') return;
    const scene = this.getCurrentScene();
    if (!scene) return;
    const choice: ChoiceData | undefined = scene.choices[choiceIdx];
    if (!choice) return;

    const cfg = this.getConfig();
    this.clearBanner();
    this.audio.unlock();
    this.prevStats = { ...this.stats };
    const nextStats: StatsState = { ...this.stats };

    let totalDelta = 0;
    let hasNegative = false;
    let hasPositive = false;
    let hitDanger = false;

    for (const key of cfg.statOrder) {
      const d = choice.deltas[key];
      if (typeof d === 'number') {
        const before = nextStats[key] ?? STAT_INITIAL;
        nextStats[key] = Math.max(STAT_MIN, Math.min(STAT_MAX, before + d));
        totalDelta += d;
        if (d > 0) hasPositive = true;
        if (d < 0) {
          hasNegative = true;
          if (nextStats[key] === 1 && before > 1) {
            hitDanger = true;
          }
        }
      }
    }

    if (choice.replaceAfterQueue && choice.replaceAfterQueue.length > 0) {
      this.queue = [
        ...this.queue.slice(0, this.currentIndex + 1),
        ...choice.replaceAfterQueue,
      ];
    }

    this.stats = nextStats;
    this.selectedChoiceIndex = choiceIdx;
    this.lastDeltas = { ...choice.deltas };
    this.failedStats = this.getZeroStats(this.stats);
    this.phase = 'result';
    this.animEpoch += 1;

    this.history.push({
      sceneId: scene.id,
      sceneTitle: scene.title,
      season: scene.season,
      isRandomEvent: Boolean(scene.isRandomEvent),
      choiceIndex: choiceIdx,
      choiceLabel: choice.label,
      deltas: { ...choice.deltas },
      statsAfter: { ...this.stats },
    });

    const triviaText = getEnrichedChoiceTrivia(scene.id, choice);
    if (triviaText) {
      const tKey = getTriviaKey(scene.id, choice.id);
      const { isNew } = recordDiscoveredTrivia(this.gameMode, tKey);
      this.lastTriviaIsNew = isNew;
      if (!this.runDiscoveredTriviaKeys.includes(tKey)) {
        this.runDiscoveredTriviaKeys.push(tKey);
      }
    } else {
      this.lastTriviaIsNew = false;
    }

    if (this.failedStats.length > 0) {
      this.audio.playStatDown();
      this.ambient.triggerStatBurst('down');
    } else if (hasPositive && !hasNegative) {
      this.audio.playStatUp();
      this.ambient.triggerStatBurst('up');
    } else if (hasNegative && !hasPositive) {
      this.audio.playStatDown();
      this.ambient.triggerStatBurst('down');
    } else if (totalDelta > 0) {
      this.audio.playStatUp();
      this.ambient.triggerStatBurst('mixed');
    } else {
      this.audio.playStatMixed();
      this.ambient.triggerStatBurst('mixed');
    }

    if (hitDanger && this.failedStats.length === 0) {
      this.audio.playDangerAlert();
    }

    this.persistActive();
    this.render();
  }

  private advanceScene(): void {
    if (this.mode !== 'playing' || this.phase !== 'result') return;
    const cfg = this.getConfig();
    this.audio.unlock();
    this.clearBanner();

    if (this.failedStats.length > 0) {
      this.mode = 'gameover';
      this.phase = 'gameover';
      this.ambient.setCelebration(false);
      clearActiveSave(this.gameMode);
      if (!this.runRecorded) {
        recordCompletedRun({
          gameMode: this.gameMode,
          cleared: false,
          failedStats: this.failedStats,
          experiencedCount: this.history.length,
          finalStats: this.stats,
        });
        this.runRecorded = true;
      }
      this.audio.playGameOver();
      this.render();
      return;
    }

    if (this.currentIndex + 1 >= this.queue.length) {
      this.mode = 'ending';
      this.phase = 'ending';
      clearActiveSave(this.gameMode);
      if (!this.runRecorded) {
        recordCompletedRun({
          gameMode: this.gameMode,
          cleared: true,
          failedStats: [],
          experiencedCount: this.history.length,
          finalStats: this.stats,
        });
        this.runRecorded = true;
      }
      this.updateStageTheme(cfg.endingStage);
      this.ambient.setCelebration(true);
      this.audio.playEndingFanfare();
      this.render();
      return;
    }

    const prevScene = this.getCurrentScene();
    this.currentIndex += 1;
    this.selectedChoiceIndex = null;
    this.lastDeltas = null;
    this.phase = 'choice';
    this.animEpoch += 1;

    const nextScene = this.getCurrentScene();
    if (nextScene) {
      this.updateStageTheme(nextScene.season, nextScene.id);
      if (nextScene.isRandomEvent) {
        this.audio.playRandomEvent();
        this.triggerEventCutin(nextScene);
      } else if (prevScene && prevScene.season !== nextScene.season) {
        this.audio.playSeasonChange();
        this.triggerStageBanner(nextScene.season);
      } else {
        this.audio.playClick();
      }
    }

    this.persistActive();
    this.render();
  }

  private returnToTitle(): void {
    this.audio.playClick();
    this.clearBanner();
    this.ambient.setCelebration(false);
    this.isConfirmingChoice = false;
    this.mode = 'title';
    this.phase = 'title';
    this.showRecordsModal = false;
    this.showStudyModal = false;
    document.body.className = 'season-spring';
    this.audio.setSeason('spring');
    this.ambient.setTheme('spring', 'normal');
    this.render();
  }

  private getActiveGuide(): GuideInfo {
    const guides = this.getConfig().guides;
    if (guides.length <= 1) {
      return guides[0] ?? { id: 'kai', name: 'かい' };
    }
    if (this.mode === 'ending') return guides[0];
    if (this.mode === 'gameover') return guides[1] ?? guides[0];
    const idx =
      (this.currentIndex + (this.phase === 'result' ? 1 : 0)) % guides.length;
    return guides[idx];
  }

  private getKaitoPresentation(scene: SceneData | null): {
    guide: GuideInfo;
    mood: KaitoMood;
    speech: string;
    emote: string;
    animClass: string;
  } {
    const cfg = this.getConfig();
    const guide = this.getActiveGuide();

    if (this.mode === 'title') {
      return {
        guide: { id: 'kai', name: 'かい' },
        mood: 'neutral',
        speech:
          'こんにちは！9つの社会科ゲームブックから、きょう体験したいテーマをえらんでね！',
        emote: '📘',
        animClass: 'kai-anim-neutral',
      };
    }

    if (this.mode === 'gameover') {
      const names = this.failedStats
        .map((k) => `「${cfg.statMeta[k]?.label ?? k}」`)
        .join('・');
      return {
        guide,
        mood: 'worried',
        speech: `${names}が 0 になってしまったね。でも大丈夫！今回の気づきをいかして、もういちど挑戦してみよう！`,
        emote: '💦',
        animClass: 'kai-anim-worried',
      };
    }

    if (this.mode === 'ending') {
      return {
        guide,
        mood: 'happy',
        speech: cfg.kaiEndingSpeech,
        emote: '🎉',
        animClass: 'kai-anim-happy',
      };
    }

    if (!scene) {
      return {
        guide,
        mood: 'neutral',
        speech: cfg.kaiDefaultSpeech,
        emote: '',
        animClass: 'kai-anim-neutral',
      };
    }

    if (this.phase === 'choice') {
      if (scene.isRandomEvent) {
        return {
          guide,
          mood: 'worried',
          speech: `あっ、「${scene.title}」が起きたよ！どんな判断をするか、よく考えて選んでみよう。`,
          emote: '❗',
          animClass: 'kai-anim-worried',
        };
      }
      if (getEnrichedSceneMaterial(scene)) {
        return {
          guide,
          mood: 'thinking',
          speech: cfg.kaiMaterialSpeech,
          emote: '💡',
          animClass: 'kai-anim-thinking',
        };
      }
      return {
        guide,
        mood: 'thinking',
        speech: cfg.kaiStageLines[scene.season] ?? cfg.kaiDefaultSpeech,
        emote: '💭',
        animClass: 'kai-anim-thinking',
      };
    }

    if (this.failedStats.length > 0) {
      const names = this.failedStats
        .map((k) => cfg.statMeta[k]?.label ?? k)
        .join('・');
      return {
        guide,
        mood: 'worried',
        speech: `たいへん！${names}が 0 になってしまったよ…。結果とポイントを確かめてみよう。`,
        emote: '💦',
        animClass: 'kai-anim-worried',
      };
    }

    const deltas = this.lastDeltas ?? {};
    const values = Object.values(deltas).filter(
      (v): v is number => typeof v === 'number'
    );
    const sum = values.reduce((a, b) => a + b, 0);
    const hasNeg = values.some((v) => v < 0);
    const hasPos = values.some((v) => v > 0);
    const dangerStats = this.getDangerStats(this.stats);

    if (dangerStats.length > 0 && hasNeg) {
      const dangerNames = dangerStats
        .map((k) => `「${cfg.statMeta[k]?.label ?? k}」`)
        .join('・');
      return {
        guide,
        mood: 'worried',
        speech: `気をつけて！${dangerNames}が 1 になったよ！つぎの判断でうまく立て直そう！`,
        emote: '⚠️',
        animClass: 'kai-anim-worried',
      };
    }

    if (hasPos && !hasNeg) {
      return {
        guide,
        mood: 'happy',
        speech:
          '状態が上がったね！ポイントや豆知識も読んで、つぎの場面へ進もう！',
        emote: '✨',
        animClass: 'kai-anim-happy',
      };
    }
    if (hasPos && hasNeg) {
      return {
        guide,
        mood: 'thinking',
        speech: cfg.kaiMixedSpeech,
        emote: '⚖️',
        animClass: 'kai-anim-thinking',
      };
    }
    if (hasNeg && sum < 0) {
      return {
        guide,
        mood: 'worried',
        speech:
          '状態が下がったところがあるね。つぎの判断で、うまく立て直していこう！',
        emote: '💦',
        animClass: 'kai-anim-worried',
      };
    }
    return {
      guide,
      mood: 'neutral',
      speech:
        'なるほど、こういう結果になるんだね！ポイントを確認して、つぎへ進もう。',
      emote: '👍',
      animClass: 'kai-anim-neutral',
    };
  }

  private renderGuideImg(guideId: GuideId, mood: KaitoMood): string {
    return `assets/characters/${guideId}_${mood}.webp`;
  }

  private getPrimaryBtnClass(modeId: GameModeId = this.gameMode): string {
    if (modeId === 'car') return 'btn-car-primary';
    if (modeId === 'news') return 'btn-news-primary';
    if (modeId === 'logistics') return 'btn-logistics-primary';
    if (modeId === 'disaster') return 'btn-disaster-primary';
    if (modeId === 'fishery') return 'btn-fishery-primary';
    if (modeId === 'forestry') return 'btn-forestry-primary';
    if (modeId === 'environment') return 'btn-environment-primary';
    if (modeId === 'trade') return 'btn-trade-primary';
    return 'btn-primary';
  }

  private renderCutinBanner(): string {
    if (!this.activeBanner) return '';
    const b = this.activeBanner;
    const cls =
      b.kind === 'event' ? 'cutin-event' : `cutin-season cutin-${b.stage}`;
    return `
      <div class="cutin-overlay ${cls}" data-epoch="${b.epoch}" aria-live="polite">
        <div class="cutin-ribbon">
          <div class="cutin-badge">${b.badge}</div>
          <div class="cutin-title">${b.title}</div>
          <div class="cutin-sub">${b.sub}</div>
        </div>
      </div>
    `;
  }

  private renderDeltaChip(
    key: StatKey,
    delta: number,
    showValues = false
  ): string {
    const cfg = this.getConfig();
    const meta = cfg.statMeta[key];
    if (!meta) return '';
    const cls =
      delta > 0 ? 'delta-up' : delta < 0 ? 'delta-down' : 'delta-zero';
    const arrow = delta > 0 ? `+${delta} ↑` : delta < 0 ? `${delta} ↓` : '±0 →';
    const valPart = showValues
      ? `<span class="delta-vals">${this.prevStats[key]} → ${this.stats[key]}</span>`
      : '';
    return `
      <span class="delta-chip ${cls}">
        <span class="delta-icon">${meta.icon}</span>
        <span class="delta-name">${meta.label}</span>
        ${valPart}
        <strong class="delta-num">${arrow}</strong>
      </span>
    `;
  }

  private renderTopBar(scene: SceneData): string {
    const cfg = this.getConfig();
    const soundOn = this.audio.isSoundEnabled();
    const stepNum = this.currentIndex + 1;
    const totalNum = this.queue.length;
    const pct = Math.round((stepNum / totalNum) * 100);

    const statsHtml = cfg.statOrder
      .map((key) => {
        const meta = cfg.statMeta[key];
        const val = this.stats[key] ?? 0;
        const prevVal = this.prevStats[key] ?? val;
        const delta =
          this.phase === 'result' && this.lastDeltas
            ? this.lastDeltas[key]
            : undefined;
        const hasDelta = typeof delta === 'number';
        const animClass =
          hasDelta && delta > 0
            ? 'stat-flash-up'
            : hasDelta && delta < 0
              ? 'stat-flash-down'
              : hasDelta
                ? 'stat-flash-zero'
                : '';
        const dangerClass =
          val === 0 ? 'stat-zero' : val === 1 ? 'stat-danger' : '';

        const pips = Array.from({ length: STAT_MAX }, (_, i) => {
          const filled = i < val;
          const justGained =
            this.phase === 'result' &&
            hasDelta &&
            delta > 0 &&
            filled &&
            i >= prevVal;
          const justLost =
            this.phase === 'result' &&
            hasDelta &&
            delta < 0 &&
            !filled &&
            i < prevVal;
          const isLastDangerPip = val === 1 && filled;
          const pipClasses = [
            'pip',
            filled ? 'pip-on' : '',
            justGained ? 'pip-gain' : '',
            justLost ? 'pip-loss' : '',
            isLastDangerPip ? 'pip-danger-last' : '',
          ]
            .filter(Boolean)
            .join(' ');
          const styleAttr = filled
            ? `background:${meta.color};--pip-color:${meta.color}`
            : justLost
              ? `--pip-color:${meta.color}`
              : '';
          return `<span class="${pipClasses}" style="${styleAttr}"></span>`;
        }).join('');

        const badge = hasDelta
          ? `<span class="stat-delta-badge ${delta > 0 ? 'b-up' : delta < 0 ? 'b-down' : 'b-zero'}">${delta > 0 ? `+${delta}↑` : delta < 0 ? `${delta}↓` : '±0'}</span>`
          : '';

        const dangerTag =
          val === 1
            ? `<span class="stat-danger-tag" title="あと1下がると0になります">⚠</span>`
            : '';

        return `
        <div class="stat-pill ${animClass} ${dangerClass}" data-stat="${key}" data-epoch="${this.animEpoch}">
          <div class="stat-pill-top">
            <span class="stat-label">${meta.icon} ${meta.label}</span>
            <span class="stat-num">${dangerTag}${val}/${STAT_MAX}</span>
          </div>
          <div class="stat-pips" aria-label="${meta.label} ${val}/${STAT_MAX}">${pips}</div>
          ${badge}
        </div>
      `;
      })
      .join('');

    const statsBarClass =
      this.gameMode === 'car' ||
      this.gameMode === 'logistics' ||
      this.gameMode === 'disaster' ||
      this.gameMode === 'fishery' ||
      this.gameMode === 'forestry' ||
      this.gameMode === 'environment' ||
      this.gameMode === 'trade'
        ? 'stats-bar stats-bar-even'
        : this.gameMode === 'news'
          ? 'stats-bar stats-bar-news'
          : 'stats-bar';

    return `
      <header class="top-bar">
        <div class="top-left">
          <div class="season-badge season-badge-${scene.season}">
            <span>${cfg.stageIcons[scene.season] ?? cfg.icon}</span>
            <span>${cfg.stageLabels[scene.season] ?? scene.seasonLabel}</span>
          </div>
          ${scene.isRandomEvent ? `<span class="event-pill">⚡ できごと</span>` : ''}
          <div class="progress-wrap" title="進行度 ${stepNum}/${totalNum}">
            <span class="progress-text">${stepNum} / ${totalNum}</span>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        </div>

        <div class="${statsBarClass}" role="status" aria-label="5つの状態">
          ${statsHtml}
        </div>

        <div class="top-right">
          <button type="button" class="icon-btn" data-action="toggle-bgm" aria-label="音のオン・オフ切り替え">
            ${soundOn ? '🔊 音ON' : '🔇 音OFF'}
          </button>
          <button type="button" class="icon-btn" data-action="go-title" aria-label="スタート画面へもどる">
            🏠 タイトル
          </button>
        </div>
      </header>
    `;
  }

  private renderModeCard(modeId: GameModeId): string {
    const cfg = this.getConfig(modeId);
    const saved = loadActiveSave(modeId);
    const records = loadPlayRecords(modeId);

    let savedSummary = '';
    if (saved) {
      try {
        const s = cfg.resolveQueueEntry(
          saved.queue[Math.min(saved.currentIndex, saved.queue.length - 1)]
        );
        const stageLbl = cfg.stageLabels[s.season] ?? s.seasonLabel;
        savedSummary = `${stageLbl}：${s.title}（${saved.currentIndex + 1}/${saved.queue.length}）`;
      } catch {
        savedSummary = `${saved.currentIndex + 1}/${saved.queue.length}`;
      }
    }

    const statPreview = cfg.statOrder
      .map((k) => {
        const m = cfg.statMeta[k];
        return `<span class="title-stat-chip" style="background:${m.bgColor};border-color:${m.color}40">${m.icon} ${m.label}</span>`;
      })
      .join('');

    const startBtnId =
      modeId === 'rice' ? 'start-btn' : `start-${modeId}-btn`;
    const startBtnClass = `${this.getPrimaryBtnClass(modeId)} btn-mode-start`;
    const guideNames = cfg.guides.map((g) => g.name).join('・');

    return `
      <article class="mode-card mode-card-${modeId}">
        <div class="mode-card-hero">
          <img class="mode-card-img" src="${cfg.heroImage}" alt="${cfg.title}" />
          <span class="mode-card-pill">${cfg.icon} ${cfg.shortTitle}モード</span>
          <span class="mode-card-guide-tag">案内：${guideNames}</span>
        </div>

        <div class="mode-card-body">
          <h2 class="mode-card-title">${cfg.title}</h2>
          <p class="mode-card-intro">${cfg.intro}</p>

          <div class="mode-card-stats">${statPreview}</div>

          <div class="mode-card-actions">
            <button type="button" class="${startBtnClass}" data-action="start-new" data-mode="${modeId}" id="${startBtnId}">
              ${cfg.icon} はじめから スタート！
            </button>
            <div class="mode-card-subactions">
              ${
                saved
                  ? `<button type="button" class="btn-secondary btn-mode-sub" data-action="resume-save" data-mode="${modeId}" title="${savedSummary}">
                       📖 つづきから
                     </button>`
                  : ''
              }
              <button type="button" class="btn-outline btn-mode-sub" data-action="open-records" data-mode="${modeId}">
                📊 きろく（クリア ${records.clearCount}回）
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  private renderTitleScreen(): string {
    const soundOn = this.audio.isSoundEnabled();
    const kai = this.getKaitoPresentation(null);

    const modeCardsHtml = GAME_MODE_ORDER.map((id) =>
      this.renderModeCard(id)
    ).join('');

    return `
      <div class="title-screen title-screen-select">
        <div class="title-bg" style="background-image:url('assets/books/rice/title_hero.webp')"></div>
        <div class="title-scrim"></div>

        <div class="title-top-actions">
          <button type="button" class="icon-btn icon-btn-light" data-action="open-study" data-mode="${this.gameMode}" id="open-study-btn">
            📚 資料室・豆知識
          </button>
          <button type="button" class="icon-btn icon-btn-light" data-action="toggle-bgm">
            ${soundOn ? '🔊 音 ON' : '🔇 音 OFF'}
          </button>
        </div>

        <main class="title-select-shell">
          <div class="title-select-header">
            <div class="title-select-heading">
              <div class="title-tag">小学5年生・社会科 ゲームブック</div>
              <h1 class="game-title-select">ゲームブックをえらぼう！</h1>
              <p class="title-rule-note">5つの状態（各0〜5・初期値3／どれか0で失敗）のバランスを考えながら判断しよう</p>
            </div>

            <div class="title-kai-compact">
              <img class="title-kai-mini" src="${this.renderGuideImg(kai.guide.id, kai.mood)}" alt="案内役 ${kai.guide.name}" />
              <div class="kai-bubble title-bubble-compact">
                <span class="kai-name">${kai.guide.name}</span>
                <p>${kai.speech}</p>
              </div>
            </div>
          </div>

          <div class="mode-cards-grid" role="region" aria-label="ゲームモード選択">
            ${modeCardsHtml}
          </div>
        </main>

        ${this.showRecordsModal ? this.renderRecordsModal() : ''}
        ${this.showStudyModal ? this.renderStudyModal() : ''}
      </div>
    `;
  }

  private renderPlayingScreen(): string {
    const cfg = this.getConfig();
    const scene = this.getCurrentScene();
    if (!scene) return '';

    const kai = this.getKaitoPresentation(scene);
    const chosen: ChoiceData | null =
      this.phase === 'result' && this.selectedChoiceIndex !== null
        ? scene.choices[this.selectedChoiceIndex]
        : null;

    const floatingDeltasHtml =
      this.phase === 'result' && this.lastDeltas
        ? `<div class="scene-delta-overlay" data-epoch="${this.animEpoch}">
            ${Object.entries(this.lastDeltas)
              .filter(([, v]) => typeof v === 'number')
              .map(([k, v]) =>
                this.renderDeltaChip(k as StatKey, v as number, false)
              )
              .join('')}
           </div>`
        : '';

    const imgClasses = [
      'scene-img',
      scene.id === 'event_typhoon' ? 'scene-img-bleed' : '',
      this.phase === 'choice' ? 'scene-reveal' : '',
    ]
      .filter(Boolean)
      .join(' ');

    let frameGlowClass = '';
    if (scene.isRandomEvent) {
      frameGlowClass = 'is-event-frame';
    } else if (this.phase === 'result' && this.lastDeltas) {
      const vals = Object.values(this.lastDeltas).filter(
        (v): v is number => typeof v === 'number'
      );
      const hasPos = vals.some((v) => v > 0);
      const hasNeg = vals.some((v) => v < 0);
      if (hasPos && !hasNeg) frameGlowClass = 'frame-glow-up';
      else if (hasNeg && !hasPos) frameGlowClass = 'frame-glow-down';
    }

    let rightBodyHtml = '';
    if (this.phase === 'choice') {
      const material = getEnrichedSceneMaterial(scene);
      const materialHtml = material ? renderMaterialCardHtml(material) : '';
      const choicesHtml = scene.choices
        .map(
          (ch, idx) => `
          <button type="button" class="choice-btn choice-stagger-${idx}" data-action="choose" data-index="${idx}">
            <span class="choice-num">${idx + 1}</span>
            <span class="choice-text">${ch.label}</span>
          </button>
        `
        )
        .join('');

      const choicesClass =
        scene.choices.length >= 4
          ? 'choices-group choices-group-4'
          : 'choices-group';

      rightBodyHtml = `
        <div class="story-scroll">
          <p class="scene-body">${scene.body}</p>
          ${materialHtml}
        </div>
        <div class="${choicesClass}" role="group" aria-label="選択肢">
          ${choicesHtml}
        </div>
      `;
    } else if (chosen) {
      const deltaStrip = Object.entries(chosen.deltas)
        .filter(([, v]) => typeof v === 'number')
        .map(([k, v]) => this.renderDeltaChip(k as StatKey, v as number, true))
        .join('');

      const isFailed = this.failedStats.length > 0;
      const isLast = this.currentIndex + 1 >= this.queue.length;
      const nextLabel = isFailed
        ? '状態が0になりました… 結果を見る ▶'
        : isLast
          ? cfg.nextLastLabel
          : 'つぎへ すすむ ▶';

      const nextBtnTheme = isFailed
        ? 'btn-warn'
        : this.getPrimaryBtnClass(this.gameMode);

      const triviaText = getEnrichedChoiceTrivia(scene.id, chosen);

      rightBodyHtml = `
        <div class="result-panel" data-epoch="${this.animEpoch}">
          <div class="chosen-recap">
            <span class="chosen-tag">えらんだこと</span>
            <span class="chosen-label">${chosen.label}</span>
          </div>

          <div class="delta-banner" role="status" aria-label="状態の変化">
            <div class="delta-banner-title">状態の変化</div>
            <div class="delta-banner-chips">${deltaStrip}</div>
          </div>

          <div class="result-cards-scroll">
            <div class="info-card info-result card-stagger-0">
              <div class="info-label">📝 結果</div>
              <p>${chosen.result}</p>
            </div>
            <div class="info-card info-point card-stagger-1">
              <div class="info-label">💡 ポイント</div>
              <p>${chosen.point}</p>
            </div>
            ${
              triviaText
                ? `<div class="info-card info-trivia card-stagger-2">
                     <div class="info-label">
                       <span>🌟 豆知識</span>
                       ${this.lastTriviaIsNew ? '<span class="trivia-new-badge">✨ NEW! コレクション追加</span>' : ''}
                     </div>
                     <p>${triviaText}</p>
                   </div>`
                : ''
            }
          </div>

          <div class="next-action-bar">
            <button type="button" class="${nextBtnTheme} btn-next" data-action="next-scene" id="next-btn">
              ${nextLabel}
            </button>
          </div>
        </div>
      `;
    }

    return `
      <div class="game-shell">
        ${this.renderTopBar(scene)}

        <main class="play-grid">
          <section class="left-pane">
            <div class="illustration-frame ${frameGlowClass}">
              <img class="${imgClasses}" src="${scene.image}" alt="${scene.title}" />
              <div class="illustration-badge ${scene.isRandomEvent ? 'ib-event' : `ib-${scene.season}`}">
                ${scene.isRandomEvent ? `⚡ ${scene.seasonLabel}のできごと` : `${cfg.stageIcons[scene.season] ?? cfg.icon} ${scene.seasonLabel}`}
              </div>
              ${floatingDeltasHtml}
            </div>

            <div class="kai-dock kai-mood-${kai.mood}" data-epoch="${this.animEpoch}">
              <div class="kai-portrait-wrap">
                <img class="kai-portrait ${kai.animClass}" src="${this.renderGuideImg(kai.guide.id, kai.mood)}" alt="${kai.guide.name}" />
                ${kai.emote ? `<span class="kai-emote" aria-hidden="true">${kai.emote}</span>` : ''}
              </div>
              <div class="kai-bubble kai-bubble-pop">
                <span class="kai-name">${kai.guide.name}</span>
                <p>${kai.speech}</p>
              </div>
            </div>
          </section>

          <section class="right-pane">
            <div class="scene-header">
              <h1 class="scene-title">
                <span class="scene-square">■</span> ${scene.title}
              </h1>
            </div>
            ${rightBodyHtml}
          </section>
        </main>

        ${this.renderCutinBanner()}
      </div>
    `;
  }

  private renderFinalStatsGrid(): string {
    const cfg = this.getConfig();
    return cfg.statOrder
      .map((k) => {
        const m = cfg.statMeta[k];
        const val = this.stats[k] ?? 0;
        const isZero = val === 0;
        const pips = Array.from({ length: STAT_MAX }, (_, i) => {
          const on = i < val;
          return `<span class="pip ${on ? 'pip-on' : ''}" style="${on ? `background:${m.color}` : ''}"></span>`;
        }).join('');
        return `
        <div class="final-stat-card ${isZero ? 'final-stat-zero' : ''}">
          <div class="final-stat-top">
            <span>${m.icon} ${m.label}</span>
            <strong>${val} / ${STAT_MAX}</strong>
          </div>
          <div class="stat-pips">${pips}</div>
          ${isZero ? `<div class="zero-tag">0 になりました</div>` : ''}
        </div>
      `;
      })
      .join('');
  }

  private renderUnitStudyContent(modeId: GameModeId): string {
    const summary = UNIT_STUDY_SUMMARIES[modeId];
    if (!summary) return '';

    const pointsHtml = summary.keyPoints
      .map((pt) => `<li>${pt}</li>`)
      .join('');

    const keywordsHtml = summary.keywords
      .map(
        (kw) => `
        <div class="study-kw-card">
          <div class="study-kw-term">🔑 ${kw.term}</div>
          <div class="study-kw-meaning">${kw.meaning}</div>
        </div>
      `
      )
      .join('');

    const materialsHtml = summary.featuredMaterials
      .map((mat) => renderMaterialCardHtml(mat))
      .join('');

    return `
      <div class="study-scroll">
        <div class="study-unit-banner">
          <span class="study-unit-tag">小学5年生・社会科 単元まとめ</span>
          <strong class="study-unit-title">${summary.unitTitle}</strong>
        </div>

        <div class="study-block">
          <h3 class="study-block-title">📌 テストにも役立つ！重要ポイント</h3>
          <ul class="study-points-list">${pointsHtml}</ul>
        </div>

        <div class="study-block">
          <h3 class="study-block-title">🔑 覚えておきたい社会科キーワード</h3>
          <div class="study-kw-grid">${keywordsHtml}</div>
        </div>

        <div class="study-block">
          <h3 class="study-block-title">📘 この単元の資料カード（全${summary.featuredMaterials.length}枚）</h3>
          <div class="study-materials-stack">${materialsHtml}</div>
        </div>
      </div>
    `;
  }

  private renderTriviaCollectionContent(
    modeId: GameModeId,
    runKeys: string[] = []
  ): string {
    const catalog = getModeTriviaCatalog(modeId);
    const discovered = new Set(loadDiscoveredTrivia(modeId));
    const discoveredItems = catalog.filter((item) => discovered.has(item.key));
    const totalCount = catalog.length;
    const foundCount = discoveredItems.length;
    const pct = totalCount > 0 ? Math.round((foundCount / totalCount) * 100) : 0;

    const runSet = new Set(runKeys);
    const sortedItems = [...discoveredItems].sort((a, b) => {
      const aRun = runSet.has(a.key) ? 0 : 1;
      const bRun = runSet.has(b.key) ? 0 : 1;
      return aRun - bRun;
    });

    const listHtml =
      sortedItems.length === 0
        ? `<div class="trivia-empty">
             <p>まだ集めた豆知識がありません。</p>
             <p class="trivia-empty-sub">ゲームブックをプレイして選択肢をえらぶと、社会科の豆知識がここにたまっていきます！</p>
           </div>`
        : sortedItems
            .map((item) => {
              const isRun = runSet.has(item.key);
              return `
                <article class="trivia-col-card ${isRun ? 'trivia-col-recent' : ''}">
                  <div class="trivia-col-head">
                    <span class="j-season">${item.stageLabel}</span>
                    <strong>${item.sceneTitle}</strong>
                    ${isRun ? '<span class="trivia-run-tag">今回ゲット！</span>' : ''}
                  </div>
                  <p class="trivia-col-text">${item.trivia}</p>
                </article>
              `;
            })
            .join('');

    return `
      <div class="study-scroll">
        <div class="trivia-progress-box">
          <div class="trivia-progress-top">
            <span>🌟 集めた豆知識コレクション</span>
            <strong>${foundCount} / ${totalCount} 件（${pct}%）</strong>
          </div>
          <div class="trivia-progress-track">
            <div class="trivia-progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="trivia-progress-hint">
            ${
              foundCount < totalCount
                ? `あと ${totalCount - foundCount} 件！別の選択肢やハプニングを体験すると新しい豆知識が集まるよ！`
                : '🎉 このモードの豆知識をすべてコンプリートしました！すごい！'
            }
          </div>
        </div>

        <div class="trivia-col-list">${listHtml}</div>
      </div>
    `;
  }

  private renderSummaryRightPanel(journeyTitle: string): string {
    const cfg = this.getConfig();
    const catalog = getModeTriviaCatalog(this.gameMode);
    const discoveredCount = loadDiscoveredTrivia(this.gameMode).length;
    const totalTriviaCount = catalog.length;

    let bodyHtml = '';
    if (this.summaryTab === 'study') {
      bodyHtml = this.renderUnitStudyContent(this.gameMode);
    } else if (this.summaryTab === 'trivia') {
      bodyHtml = this.renderTriviaCollectionContent(
        this.gameMode,
        this.runDiscoveredTriviaKeys
      );
    } else {
      bodyHtml = `
        <div class="journey-list">
          ${this.history
            .map(
              (h, i) => `
            <div class="journey-item">
              <span class="journey-idx">${i + 1}</span>
              <div class="journey-content">
                <div class="journey-scene">
                  <span class="j-season">${cfg.stageLabels[h.season] ?? h.season}</span>
                  <strong>${h.sceneTitle}</strong>
                  ${h.isRandomEvent ? '<span class="j-event">できごと</span>' : ''}
                </div>
                <div class="journey-choice">${h.choiceLabel}</div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    return `
      <div class="summary-right">
        <div class="summary-tabs" role="tablist" aria-label="ふりかえりと資料の切り替え">
          <button type="button" class="summary-tab ${this.summaryTab === 'journey' ? 'summary-tab-active' : ''}" data-action="switch-summary-tab" data-tab="journey">
            📖 ${journeyTitle}（${this.history.length}）
          </button>
          <button type="button" class="summary-tab ${this.summaryTab === 'study' ? 'summary-tab-active' : ''}" data-action="switch-summary-tab" data-tab="study">
            📘 資料まとめ
          </button>
          <button type="button" class="summary-tab ${this.summaryTab === 'trivia' ? 'summary-tab-active' : ''}" data-action="switch-summary-tab" data-tab="trivia">
            🌟 豆知識（${discoveredCount}/${totalTriviaCount}）
          </button>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  private renderGameOverScreen(): string {
    const cfg = this.getConfig();
    const kai = this.getKaitoPresentation(null);
    const failedLabels = this.failedStats
      .map((k) => `${cfg.statMeta[k]?.icon ?? ''} ${cfg.statMeta[k]?.label ?? k}`)
      .join(' ・ ');
    const retryBtnClass = `${this.getPrimaryBtnClass(this.gameMode)} btn-xl`;

    return `
      <div class="summary-screen summary-gameover">
        <div class="summary-card summary-card-enter">
          <div class="summary-header gameover-header">
            <span class="summary-badge badge-warn">${cfg.stopBadge}</span>
            <h1>「${failedLabels}」が 0 になりました</h1>
            <p class="summary-sub">ここまで <strong>${this.history.length}</strong> 件のできごとを経験しました。${cfg.stopBalanceNote}</p>
          </div>

          <div class="summary-body">
            <div class="summary-left">
              <div class="kai-dock kai-dock-summary kai-mood-${kai.mood}">
                <div class="kai-portrait-wrap">
                  <img class="kai-portrait ${kai.animClass}" src="${this.renderGuideImg(kai.guide.id, kai.mood)}" alt="${kai.guide.name}" />
                  ${kai.emote ? `<span class="kai-emote" aria-hidden="true">${kai.emote}</span>` : ''}
                </div>
                <div class="kai-bubble">
                  <span class="kai-name">${kai.guide.name}</span>
                  <p>${kai.speech}</p>
                </div>
              </div>
              <div class="final-stats-grid">${this.renderFinalStatsGrid()}</div>
            </div>

            ${this.renderSummaryRightPanel('ふりかえり')}
          </div>

          <div class="summary-actions">
            <button type="button" class="${retryBtnClass}" data-action="start-new" data-mode="${this.gameMode}">
              🔄 もういちど チャレンジ！
            </button>
            <button type="button" class="btn-outline btn-lg" data-action="go-title">
              🏠 スタート画面へもどる
            </button>
          </div>
        </div>
        ${this.showStudyModal ? this.renderStudyModal() : ''}
      </div>
    `;
  }

  private startReviewQuiz(modeId: GameModeId = this.gameMode): void {
    this.gameMode = modeId;
    const cfg = this.getConfig(modeId);
    const questions = REVIEW_QUIZZES[modeId] ?? [];
    if (questions.length === 0) return;

    this.audio.unlock();
    this.audio.playSeasonChange();
    this.clearBanner();
    this.ambient.setCelebration(false);
    this.isConfirmingChoice = false;
    this.showRecordsModal = false;

    this.quizQuestions = questions;
    this.quizIndex = 0;
    this.quizPhase = 'question';
    this.quizSelectedIndex = null;
    this.quizAnswers = [];
    this.quizRecorded = false;
    this.mode = 'quiz';
    this.phase = 'quiz';
    this.animEpoch += 1;

    this.updateStageTheme(cfg.endingStage);
    this.render();
  }

  private handleQuizAnswer(choiceIdx: number): void {
    if (this.mode !== 'quiz' || this.quizPhase !== 'question') return;
    const q = this.quizQuestions[this.quizIndex];
    if (!q || choiceIdx < 0 || choiceIdx >= q.choices.length) return;

    this.audio.unlock();
    const isCorrect = choiceIdx === q.correctIndex;
    this.quizSelectedIndex = choiceIdx;
    this.quizPhase = 'feedback';
    this.animEpoch += 1;

    this.quizAnswers.push({
      questionIndex: this.quizIndex,
      selectedIndex: choiceIdx,
      correct: isCorrect,
    });

    if (isCorrect) {
      this.audio.playStatUp();
      this.ambient.triggerStatBurst('up');
    } else {
      this.audio.playStatMixed();
    }

    this.render();
  }

  private advanceQuiz(): void {
    if (this.mode !== 'quiz' || this.quizPhase !== 'feedback') return;
    this.audio.unlock();

    if (this.quizIndex + 1 >= this.quizQuestions.length) {
      this.quizPhase = 'summary';
      this.animEpoch += 1;
      const correctCount = this.quizAnswers.filter((a) => a.correct).length;
      if (!this.quizRecorded) {
        recordQuizResult(this.gameMode, correctCount, this.quizQuestions.length);
        this.quizRecorded = true;
      }
      if (correctCount >= Math.ceil(this.quizQuestions.length * 0.75)) {
        this.ambient.setCelebration(true);
        this.audio.playEndingFanfare();
      } else {
        this.ambient.setCelebration(false);
        this.audio.playSeasonChange();
      }
      this.render();
      return;
    }

    this.quizIndex += 1;
    this.quizSelectedIndex = null;
    this.quizPhase = 'question';
    this.animEpoch += 1;
    this.audio.playClick();
    this.render();
  }

  private returnToEnding(): void {
    this.audio.playClick();
    this.clearBanner();
    this.ambient.setCelebration(false);
    if (this.history.length > 0) {
      this.mode = 'ending';
      this.phase = 'ending';
      this.updateStageTheme(this.getConfig().endingStage);
      this.render();
    } else {
      this.returnToTitle();
    }
  }

  private renderQuizScreen(): string {
    const cfg = this.getConfig();
    const soundOn = this.audio.isSoundEnabled();
    const totalQ = this.quizQuestions.length;
    const guides = cfg.guides;
    const guide =
      guides[(this.quizIndex + (this.quizPhase === 'feedback' ? 1 : 0)) % guides.length] ??
      { id: 'kai' as GuideId, name: 'かい' };

    if (this.quizPhase === 'summary') {
      const correctCount = this.quizAnswers.filter((a) => a.correct).length;
      const quizRec = loadQuizRecord(this.gameMode, totalQ);
      const isPerfect = correctCount === totalQ;
      const isGreat = correctCount >= Math.ceil(totalQ * 0.75);
      const rankBadge = isPerfect
        ? `🌟 ${cfg.shortTitle}パーフェクト博士！`
        : isGreat
          ? `🏅 ${cfg.shortTitle}マスター！`
          : `📘 いいおさらいになったね！`;
      const guideMood: KaitoMood = isGreat ? 'happy' : 'neutral';
      const guideEmote = isPerfect ? '🎉' : isGreat ? '✨' : '💡';
      const guideSpeech = isPerfect
        ? `全問せいかい、すごいね！${cfg.shortTitle}のポイントや豆知識がばっちり身についているよ！`
        : isGreat
          ? `よくできたね！${totalQ}問中${correctCount}問せいかいだよ！まちがえたところもおさらいできたね！`
          : `おつかれさま！クイズでおさらいすると、${cfg.shortTitle}の工夫がもっとよく分かるね。もういちど挑戦してみよう！`;
      const primaryBtn = `${this.getPrimaryBtnClass(this.gameMode)} btn-xl`;

      return `
        <div class="summary-screen summary-ending summary-quiz">
          <div class="summary-card summary-card-enter ending-card-glow">
            <div class="summary-header ending-header quiz-summary-header">
              <span class="summary-badge badge-clear badge-sparkle">${rankBadge}</span>
              <h1>${cfg.icon} ${cfg.shortTitle}　ふりかえりクイズ結果</h1>
              <p class="summary-sub">これまでの学習をおさらいできたね！きろくは自動で保存されました。</p>
            </div>

            <div class="summary-body">
              <div class="summary-left">
                <div class="ending-hero-row">
                  <img class="ending-scene-thumb" src="${cfg.endingImage}" alt="${cfg.endingImageAlt}" />
                  <div class="ending-score-box quiz-score-box">
                    <div class="ending-score-label">せいかい数</div>
                    <div class="ending-score-val">${correctCount}<span> / ${totalQ} 問</span></div>
                    <div class="quiz-best-pill">🏆 最高きろく：${quizRec.bestScore} / ${totalQ} 問（挑戦 ${quizRec.attempts}回）</div>
                  </div>
                </div>

                <div class="kai-dock kai-dock-summary kai-mood-${guideMood}">
                  <div class="kai-portrait-wrap">
                    <img class="kai-portrait kai-anim-${guideMood}" src="${this.renderGuideImg(guide.id, guideMood)}" alt="${guide.name}" />
                    <span class="kai-emote" aria-hidden="true">${guideEmote}</span>
                  </div>
                  <div class="kai-bubble">
                    <span class="kai-name">${guide.name}</span>
                    <p>${guideSpeech}</p>
                  </div>
                </div>
              </div>

              <div class="summary-right">
                <h2 class="summary-section-title">もんだいのふりかえり（${totalQ}問）</h2>
                <div class="journey-list">
                  ${this.quizQuestions
                    .map((q, idx) => {
                      const ans = this.quizAnswers.find((a) => a.questionIndex === idx);
                      const ok = Boolean(ans?.correct);
                      return `
                        <div class="journey-item quiz-recap-item ${ok ? 'quiz-recap-ok' : 'quiz-recap-miss'}">
                          <span class="journey-idx ${ok ? 'quiz-idx-ok' : 'quiz-idx-miss'}">${ok ? '⭕' : '💡'}</span>
                          <div class="journey-content">
                            <div class="journey-scene">
                              <strong>Q${idx + 1}. ${q.question}</strong>
                            </div>
                            <div class="journey-choice">こたえ：${q.choices[q.correctIndex]}</div>
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            </div>

            <div class="summary-actions">
              <button type="button" class="${primaryBtn}" data-action="start-quiz" data-mode="${this.gameMode}">
                🔄 もういちど クイズに挑戦
              </button>
              <button type="button" class="btn-secondary btn-lg" data-action="open-study" data-mode="${this.gameMode}">
                📚 資料まとめ・豆知識
              </button>
              ${
                this.history.length > 0
                  ? `<button type="button" class="btn-secondary btn-lg" data-action="back-to-ending">
                       🏁 結末画面にもどる
                     </button>`
                  : ''
              }
              <button type="button" class="btn-outline btn-lg" data-action="go-title">
                🏠 スタート画面へ
              </button>
            </div>
          </div>
          ${this.showStudyModal ? this.renderStudyModal() : ''}
        </div>
      `;
    }

    const q = this.quizQuestions[this.quizIndex];
    if (!q) return '';

    const qNum = this.quizIndex + 1;
    const pct = Math.round((qNum / totalQ) * 100);
    const isFeedback = this.quizPhase === 'feedback';
    const isCorrect = isFeedback && this.quizSelectedIndex === q.correctIndex;
    const correctSoFar = this.quizAnswers.filter((a) => a.correct).length;

    const guideMood: KaitoMood = !isFeedback
      ? 'thinking'
      : isCorrect
        ? 'happy'
        : 'neutral';
    const guideEmote = !isFeedback ? '❓' : isCorrect ? '🎉' : '💡';
    const guideSpeech = !isFeedback
      ? `第${qNum}問だよ！ゲームブックで出てきたポイントや豆知識を思い出しながらえらんでみてね！`
      : isCorrect
        ? '大せいかい！よくおぼえていたね！おさらい解説も読んでみよう！'
        : 'おしい！でもこれでしっかり覚えられるよ。下の解説でおさらいしよう！';

    const choicesHtml = q.choices
      .map((label, idx) => {
        let extraCls = '';
        let mark = `${idx + 1}`;
        if (isFeedback) {
          if (idx === q.correctIndex) {
            extraCls = 'quiz-choice-correct';
            mark = '⭕';
          } else if (idx === this.quizSelectedIndex) {
            extraCls = 'quiz-choice-wrong';
            mark = '✕';
          } else {
            extraCls = 'quiz-choice-dim';
          }
        }
        return `
          <button
            type="button"
            class="choice-btn choice-stagger-${idx} ${extraCls}"
            data-action="quiz-answer"
            data-index="${idx}"
            ${isFeedback ? 'disabled' : ''}
          >
            <span class="choice-num">${mark}</span>
            <span class="choice-text">${label}</span>
          </button>
        `;
      })
      .join('');

    const nextLabel =
      qNum >= totalQ ? 'クイズの結果を見る ▶' : 'つぎのもんだいへ ▶';
    const nextBtnClass = `${this.getPrimaryBtnClass(this.gameMode)} btn-next`;

    return `
      <div class="game-shell quiz-shell">
        <header class="top-bar quiz-top-bar">
          <div class="top-left">
            <div class="season-badge season-badge-${cfg.endingStage}">
              <span>❓</span>
              <span>${cfg.shortTitle} ふりかえりクイズ</span>
            </div>
            <div class="progress-wrap" title="もんだい ${qNum}/${totalQ}">
              <span class="progress-text">第 ${qNum} / ${totalQ} 問</span>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
          </div>

          <div class="quiz-score-strip" role="status" aria-label="せいかい数">
            <span class="quiz-score-chip">⭕ せいかい：<strong>${correctSoFar}</strong> / ${totalQ}</span>
          </div>

          <div class="top-right">
            <button type="button" class="icon-btn" data-action="toggle-bgm" aria-label="音のオン・オフ切り替え">
              ${soundOn ? '🔊 音ON' : '🔇 音OFF'}
            </button>
            ${
              this.history.length > 0
                ? `<button type="button" class="icon-btn" data-action="back-to-ending">🏁 結末へ</button>`
                : ''
            }
            <button type="button" class="icon-btn" data-action="go-title" aria-label="スタート画面へもどる">
              🏠 タイトル
            </button>
          </div>
        </header>

        <main class="play-grid">
          <section class="left-pane">
            <div class="illustration-frame ${isFeedback ? (isCorrect ? 'frame-glow-up' : 'frame-glow-quiz-hint') : ''}">
              <img class="scene-img ${!isFeedback ? 'scene-reveal' : ''}" src="${q.image}" alt="第${qNum}問のイラスト" />
              <div class="illustration-badge ib-${cfg.endingStage}">
                ❓ ふりかえり Q${qNum}
              </div>
              ${
                isFeedback
                  ? `<div class="scene-delta-overlay" data-epoch="${this.animEpoch}">
                       <span class="delta-chip ${isCorrect ? 'delta-up' : 'delta-zero'}">
                         <strong class="delta-num">${isCorrect ? '⭕ 大せいかい！' : '💡 おさらいポイント'}</strong>
                       </span>
                     </div>`
                  : ''
              }
            </div>

            <div class="kai-dock kai-mood-${guideMood}" data-epoch="${this.animEpoch}">
              <div class="kai-portrait-wrap">
                <img class="kai-portrait kai-anim-${guideMood}" src="${this.renderGuideImg(guide.id, guideMood)}" alt="${guide.name}" />
                <span class="kai-emote" aria-hidden="true">${guideEmote}</span>
              </div>
              <div class="kai-bubble kai-bubble-pop">
                <span class="kai-name">${guide.name}</span>
                <p>${guideSpeech}</p>
              </div>
            </div>
          </section>

          <section class="right-pane">
            <div class="scene-header">
              <h1 class="scene-title">
                <span class="scene-square">Q${qNum}</span> ${cfg.shortTitle}のおさらいクイズ
              </h1>
            </div>

            <div class="story-scroll quiz-question-scroll">
              <p class="scene-body quiz-question-text">${q.question}</p>
              ${
                isFeedback
                  ? `<div class="info-card ${isCorrect ? 'info-result' : 'info-point'} quiz-explain-card card-stagger-0">
                       <div class="info-label">${isCorrect ? '🎉 せいかい！おさらい解説' : '💡 おさらい解説'}</div>
                       <p>${q.explanation}</p>
                     </div>`
                  : ''
              }
            </div>

            <div class="choices-group" role="group" aria-label="クイズの選択肢">
              ${choicesHtml}
            </div>

            ${
              isFeedback
                ? `<div class="next-action-bar">
                     <button type="button" class="${nextBtnClass}" data-action="quiz-next" id="quiz-next-btn">
                       ${nextLabel}
                     </button>
                   </div>`
                : ''
            }
          </section>
        </main>
      </div>
    `;
  }

  private renderEndingScreen(): string {
    const cfg = this.getConfig();
    const kai = this.getKaitoPresentation(null);
    const total = computeTotalScore(this.stats, this.gameMode);
    const randomEventCount = this.history.filter((h) => h.isRandomEvent).length;
    const endingText = cfg.formatEndingText(
      this.history.length,
      randomEventCount
    );
    const replayBtnClass = `${this.getPrimaryBtnClass(this.gameMode)} btn-xl`;
    const quizTotal = (REVIEW_QUIZZES[this.gameMode] ?? []).length;
    const quizRec = loadQuizRecord(this.gameMode, quizTotal);
    const quizBtnLabel =
      quizRec.attempts > 0
        ? `❓ ふりかえりクイズに挑戦！（最高 ${quizRec.bestScore}/${quizTotal}問）`
        : `❓ ふりかえりクイズに挑戦！（全${quizTotal}問）`;

    return `
      <div class="summary-screen summary-ending">
        <div class="summary-card summary-card-enter ending-card-glow">
          <div class="summary-header ending-header">
            <span class="summary-badge badge-clear badge-sparkle">${cfg.clearBadge}</span>
            <h1>${cfg.title}　結末</h1>
            <p class="ending-verbatim">${endingText}</p>
          </div>

          <div class="summary-body">
            <div class="summary-left">
              <div class="ending-hero-row">
                <img class="ending-scene-thumb" src="${cfg.endingImage}" alt="${cfg.endingImageAlt}" />
                <div class="ending-score-box">
                  <div class="ending-score-label">5つの状態の合計</div>
                  <div class="ending-score-val">${total}<span> / ${STAT_MAX * cfg.statOrder.length}</span></div>
                </div>
              </div>

              <div class="final-stats-grid">${this.renderFinalStatsGrid()}</div>

              <div class="kai-dock kai-dock-summary kai-mood-${kai.mood}">
                <div class="kai-portrait-wrap">
                  <img class="kai-portrait ${kai.animClass}" src="${this.renderGuideImg(kai.guide.id, kai.mood)}" alt="${kai.guide.name}" />
                  ${kai.emote ? `<span class="kai-emote" aria-hidden="true">${kai.emote}</span>` : ''}
                </div>
                <div class="kai-bubble">
                  <span class="kai-name">${kai.guide.name}</span>
                  <p>${kai.speech}</p>
                </div>
              </div>
            </div>

            ${this.renderSummaryRightPanel('ふりかえり')}
          </div>

          <div class="summary-actions">
            <button type="button" class="btn-quiz-cta btn-xl" data-action="start-quiz" data-mode="${this.gameMode}" id="start-quiz-btn">
              ${quizBtnLabel}
            </button>
            <button type="button" class="${replayBtnClass}" data-action="start-new" data-mode="${this.gameMode}">
              ${cfg.icon} もういちど プレイする
            </button>
            <button type="button" class="btn-secondary btn-lg" data-action="open-records" data-mode="${this.gameMode}">
              📊 きろくを見る
            </button>
            <button type="button" class="btn-outline btn-lg" data-action="go-title">
              🏠 スタート画面へ
            </button>
          </div>
        </div>
        ${this.showRecordsModal ? this.renderRecordsModal() : ''}
        ${this.showStudyModal ? this.renderStudyModal() : ''}
      </div>
    `;
  }

  private renderStudyModal(): string {
    const modeId = this.studyModalMode;
    const cfg = this.getConfig(modeId);
    const catalog = getModeTriviaCatalog(modeId);
    const discoveredCount = loadDiscoveredTrivia(modeId).length;

    const modeTabsHtml = GAME_MODE_ORDER.map((id) => {
      const m = this.getConfig(id);
      const active = id === modeId ? 'rec-tab-active' : '';
      return `
        <button type="button" class="rec-tab ${active}" data-action="switch-study-mode" data-mode="${id}">
          ${m.icon} ${m.shortTitle}
        </button>
      `;
    }).join('');

    const contentHtml =
      this.studyModalTab === 'trivia'
        ? this.renderTriviaCollectionContent(modeId)
        : this.renderUnitStudyContent(modeId);

    return `
      <div class="modal-backdrop" data-action="close-study">
        <div class="modal-card modal-card-study" role="dialog" aria-modal="true" aria-label="社会科 資料室・豆知識コレクション">
          <div class="modal-header">
            <h2>📚 ${cfg.icon} ${cfg.shortTitle}　資料室・豆知識</h2>
            <button type="button" class="icon-btn" data-action="close-study">✕ とじる</button>
          </div>

          <div class="rec-tabs" role="tablist" aria-label="単元の切り替え">
            ${modeTabsHtml}
          </div>

          <div class="study-subtabs" role="tablist" aria-label="資料と豆知識の切り替え">
            <button type="button" class="summary-tab ${this.studyModalTab === 'study' ? 'summary-tab-active' : ''}" data-action="switch-study-tab" data-tab="study">
              📘 単元の資料まとめ・キーワード
            </button>
            <button type="button" class="summary-tab ${this.studyModalTab === 'trivia' ? 'summary-tab-active' : ''}" data-action="switch-study-tab" data-tab="trivia">
              🌟 豆知識コレクション（${discoveredCount}/${catalog.length}）
            </button>
          </div>

          <div class="study-modal-body">${contentHtml}</div>
        </div>
      </div>
    `;
  }

  private renderRecordsModal(): string {
    const recMode = this.recordsModalMode;
    const cfg = this.getConfig(recMode);
    const records = loadPlayRecords(recMode);
    const quizTotal = (REVIEW_QUIZZES[recMode] ?? []).length;
    const quizRec = loadQuizRecord(recMode, quizTotal);

    const tabsHtml = GAME_MODE_ORDER.map((id) => {
      const m = this.getConfig(id);
      const active = id === recMode ? 'rec-tab-active' : '';
      return `
        <button type="button" class="rec-tab ${active}" data-action="switch-records-tab" data-mode="${id}">
          ${m.icon} ${m.shortTitle}
        </button>
      `;
    }).join('');

    const listHtml =
      records.history.length === 0
        ? `<p class="records-empty">${cfg.recordsEmptyHint}</p>`
        : records.history
            .map(
              (r) => `
            <div class="record-row ${r.cleared ? 'rec-clear' : 'rec-fail'}">
              <div class="rec-top">
                <span class="rec-status">${r.cleared ? cfg.recordClearLabel : '⚠️ 途中でストップ'}</span>
                <span class="rec-date">${r.date}</span>
              </div>
              <div class="rec-meta">
                <span>体験：${r.experiencedCount}件</span>
                <span>合計：<strong>${r.totalScore} / 25</strong></span>
                ${
                  !r.cleared && r.failedStats.length > 0
                    ? `<span class="rec-fail-note">0になった状態：${r.failedStats.map((k) => cfg.statMeta[k]?.label ?? k).join('・')}</span>`
                    : ''
                }
              </div>
            </div>
          `
            )
            .join('');

    return `
      <div class="modal-backdrop" data-action="close-records">
        <div class="modal-card" role="dialog" aria-modal="true" aria-label="プレイきろく">
          <div class="modal-header">
            <h2>📊 これまでのきろく</h2>
            <button type="button" class="icon-btn" data-action="close-records">✕ とじる</button>
          </div>

          <div class="rec-tabs" role="tablist" aria-label="モードの切り替え">
            ${tabsHtml}
          </div>

          <div class="records-kpi records-kpi-4">
            <div class="kpi-box"><span>プレイ回数</span><strong>${records.playCount}回</strong></div>
            <div class="kpi-box"><span>クリア回数</span><strong>${records.clearCount}回</strong></div>
            <div class="kpi-box"><span>最高合計</span><strong>${records.bestScore} / 25</strong></div>
            <div class="kpi-box"><span>クイズ最高</span><strong>${quizRec.attempts > 0 ? `${quizRec.bestScore} / ${quizTotal}問` : '未挑戦'}</strong></div>
          </div>

          <div class="records-list">${listHtml}</div>
        </div>
      </div>
    `;
  }

  private bindDomHandlers(): void {
    this.root.querySelectorAll<HTMLElement>('[data-action]').forEach((el) => {
      el.addEventListener('click', (ev) => {
        const action = el.dataset.action;
        if (!action) return;
        if (
          (action === 'close-records' || action === 'close-study') &&
          el.classList.contains('modal-backdrop') &&
          ev.target !== el
        ) {
          return;
        }
        ev.stopPropagation();

        const modeAttr = el.dataset.mode as GameModeId | undefined;
        const tabAttr = el.dataset.tab;

        switch (action) {
          case 'start-new':
            this.startNewGame(modeAttr ?? this.gameMode);
            break;
          case 'resume-save':
            this.resumeSavedGame(modeAttr ?? this.gameMode);
            break;
          case 'choose': {
            const idx = Number(el.dataset.index);
            if (!Number.isNaN(idx)) {
              this.handleChoiceClick(idx);
            }
            break;
          }
          case 'next-scene':
            this.advanceScene();
            break;
          case 'start-quiz':
            this.startReviewQuiz(modeAttr ?? this.gameMode);
            break;
          case 'quiz-answer': {
            const idx = Number(el.dataset.index);
            if (!Number.isNaN(idx)) {
              this.handleQuizAnswer(idx);
            }
            break;
          }
          case 'quiz-next':
            this.advanceQuiz();
            break;
          case 'back-to-ending':
            this.returnToEnding();
            break;
          case 'go-title':
            this.returnToTitle();
            break;
          case 'toggle-bgm':
            this.audio.toggleMute();
            this.render();
            break;
          case 'open-records':
            this.audio.playClick();
            this.recordsModalMode = modeAttr ?? this.gameMode;
            this.showRecordsModal = true;
            this.showStudyModal = false;
            this.render();
            break;
          case 'switch-records-tab':
            if (modeAttr) {
              this.audio.playClick();
              this.recordsModalMode = modeAttr;
              this.render();
            }
            break;
          case 'close-records':
            this.audio.playClick();
            this.showRecordsModal = false;
            this.render();
            break;
          case 'switch-summary-tab':
            if (tabAttr === 'journey' || tabAttr === 'study' || tabAttr === 'trivia') {
              this.audio.playClick();
              this.summaryTab = tabAttr;
              this.render();
            }
            break;
          case 'open-study':
            this.audio.playClick();
            this.studyModalMode = modeAttr ?? this.gameMode;
            this.studyModalTab = 'study';
            this.showStudyModal = true;
            this.showRecordsModal = false;
            this.render();
            break;
          case 'switch-study-mode':
            if (modeAttr) {
              this.audio.playClick();
              this.studyModalMode = modeAttr;
              this.render();
            }
            break;
          case 'switch-study-tab':
            if (tabAttr === 'study' || tabAttr === 'trivia') {
              this.audio.playClick();
              this.studyModalTab = tabAttr;
              this.render();
            }
            break;
          case 'close-study':
            this.audio.playClick();
            this.showStudyModal = false;
            this.render();
            break;
        }
      });
    });
  }

  private render(): void {
    if (this.mode === 'title') {
      this.root.innerHTML = this.renderTitleScreen();
    } else if (this.mode === 'playing') {
      this.root.innerHTML = this.renderPlayingScreen();
    } else if (this.mode === 'quiz') {
      this.root.innerHTML = this.renderQuizScreen();
    } else if (this.mode === 'gameover') {
      this.root.innerHTML = this.renderGameOverScreen();
    } else {
      this.root.innerHTML = this.renderEndingScreen();
    }
    this.bindDomHandlers();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  const canvas = document.getElementById(
    'ambient-canvas'
  ) as HTMLCanvasElement | null;
  const fxCanvas = document.getElementById(
    'fx-canvas'
  ) as HTMLCanvasElement | null;
  if (!app || !canvas) return;
  new SocialStudiesGamebook(app, canvas, fxCanvas);
});
