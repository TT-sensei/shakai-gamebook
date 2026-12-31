import type { GameBookModule, GameModeConfig } from '../../types';
import {
  ALL_DISASTER_SCENES_MAP,
  DISASTER_GAME_INTRO,
  DISASTER_GAME_TITLE,
  DISASTER_STAGE_ICONS,
  DISASTER_STAGE_LABELS,
  DISASTER_STAGE_SUBTITLES,
  DISASTER_STAT_META,
  DISASTER_STAT_ORDER,
  buildDisasterQueue,
  createInitialDisasterStats,
  formatDisasterEndingText,
  resolveDisasterQueueEntry,
} from './scenario';
import {
  EXTRA_MATERIALS,
  EXTRA_TRIVIA,
  REVIEW_QUIZ,
  UNIT_STUDY_SUMMARY,
} from './extras';

export const MODE_CONFIG: GameModeConfig = {
    id: 'disaster',
    title: DISASTER_GAME_TITLE,
    shortTitle: '防災',
    icon: '🛡️',
    intro: DISASTER_GAME_INTRO,
    heroImage: 'assets/books/disaster/dis_prepare_town.webp',
    endingImage: 'assets/books/disaster/dis_help_together.webp',
    endingImageAlt: 'みんなで助け合う避難所',
    themeClass: 'mode-disaster',
    guides: [
      { id: 'riku', name: 'りく' },
      { id: 'tsuki', name: 'つき' },
      { id: 'nami', name: 'なみ' },
    ],
    statOrder: DISASTER_STAT_ORDER,
    statMeta: DISASTER_STAT_META,
    stageLabels: DISASTER_STAGE_LABELS,
    stageIcons: DISASTER_STAGE_ICONS,
    stageSubtitles: DISASTER_STAGE_SUBTITLES,
    stageBadgeTitle: 'ステップのきりかえ',
    stageChapterSuffix: 'のステップ',
    eventSubPrefix: 'のできごとが起きた！',
    nextLastLabel: '防災のまとめを見る ▶',
    stopBadge: '防災ストップ',
    stopBalanceNote:
      '防災では、5つの状態のバランスを保つことが大切です。',
    clearBadge: '🎉 防災体験 完了！',
    recordClearLabel: '🛡️ 体験完了',
    recordsEmptyHint:
      'まだプレイのきろくがありません。防災ゲームブックに挑戦してみよう！',
    summaryJourneyTitle: '防災のふりかえり',
    kaiEndingSpeech:
      'おつかれさま！地域の危険を知って備え、情報を確かめて安全に行動し、みんなで助け合うことが大切なんだね！',
    kaiMixedSpeech:
      '上がった状態と下がった状態があるね。防災も5つのバランスを意識して考えよう！',
    kaiMaterialSpeech:
      '資料もヒントになるよ！警戒レベルや雨・川の様子を確かめながら判断しよう。',
    kaiDefaultSpeech: 'さあ、いっしょに防災について考えよう！',
    kaiStageLines: {
      dis_know:
        'まずは自然災害のしくみや、土地の特徴を知ることから始めよう！',
      dis_prepare:
        '普段からの備えや、まちを守る仕組みを確認しておこう！',
      dis_act:
        'いざ災害が起きたときの行動だよ！最新の情報を確かめて安全を最優先に選ぼう！',
      dis_help:
        '避難したあとも大切だよ。地域のみんなで支え合う方法を考えよう！',
    },
    defaultStage: 'dis_know',
    endingStage: 'dis_help',
    createInitialStats: createInitialDisasterStats,
    formatEndingText: formatDisasterEndingText,
    buildQueue: buildDisasterQueue,
    resolveQueueEntry: resolveDisasterQueueEntry,
  };

export const disasterBook: GameBookModule = {
  id: 'disaster',
  mode: MODE_CONFIG,
  scenesMap: ALL_DISASTER_SCENES_MAP,
  unitStudySummary: UNIT_STUDY_SUMMARY,
  extraMaterials: EXTRA_MATERIALS,
  reviewQuiz: REVIEW_QUIZ,
  extraTrivia: EXTRA_TRIVIA,
};
