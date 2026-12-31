import type { GameBookModule, GameModeConfig } from '../../types';
import {
  ALL_ENVIRONMENT_SCENES_MAP,
  ENVIRONMENT_GAME_INTRO,
  ENVIRONMENT_GAME_TITLE,
  ENVIRONMENT_STAGE_ICONS,
  ENVIRONMENT_STAGE_LABELS,
  ENVIRONMENT_STAGE_SUBTITLES,
  ENVIRONMENT_STAT_META,
  ENVIRONMENT_STAT_ORDER,
  buildEnvironmentQueue,
  createInitialEnvironmentStats,
  formatEnvironmentEndingText,
  resolveEnvironmentQueueEntry,
} from './scenario';
import {
  EXTRA_MATERIALS,
  EXTRA_TRIVIA,
  REVIEW_QUIZ,
  UNIT_STUDY_SUMMARY,
} from './extras';

export const MODE_CONFIG: GameModeConfig = {
    id: 'environment',
    title: ENVIRONMENT_GAME_TITLE,
    shortTitle: '環境を守る',
    icon: '🌍',
    intro: ENVIRONMENT_GAME_INTRO,
    heroImage: 'assets/books/environment/env_pol_factory.webp',
    endingImage: 'assets/books/environment/env_fut_world.webp',
    endingImageAlt: '産業と自然が共存する未来の町',
    themeClass: 'mode-environment',
    guides: [
      { id: 'riku', name: 'りく' },
      { id: 'sora', name: 'そら' },
      { id: 'saku', name: 'さく' },
    ],
    statOrder: ENVIRONMENT_STAT_ORDER,
    statMeta: ENVIRONMENT_STAT_META,
    stageLabels: ENVIRONMENT_STAGE_LABELS,
    stageIcons: ENVIRONMENT_STAGE_ICONS,
    stageSubtitles: ENVIRONMENT_STAGE_SUBTITLES,
    stageBadgeTitle: 'ステップのきりかえ',
    stageChapterSuffix: 'のステップ',
    eventSubPrefix: 'の途中で予定外のできごとが起きた！',
    nextLastLabel: '環境を守るまとめを見る ▶',
    stopBadge: '環境づくりストップ',
    stopBalanceNote:
      '環境を守る仕事では、5つの状態のバランスを保つことが大切です。',
    clearBadge: '🎉 産業と自然が共存する町へ！',
    recordClearLabel: '🌍 未来の町へ',
    recordsEmptyHint:
      'まだプレイのきろくがありません。環境を守るゲームブックに挑戦してみよう！',
    summaryJourneyTitle: '環境を守るふりかえり',
    kaiEndingSpeech:
      'おつかれさま！産業を発展させることと、空気や水・生き物を守ること。その両方をみんなで協力して考えることが大切なんだね！',
    kaiMixedSpeech:
      '上がった状態と下がった状態があるね。産業と自然を守るバランスを考えるのが大切だよ！',
    kaiMaterialSpeech:
      '資料もヒントになるよ！公害の歴史や教訓を確かめながら、どう行動するか考えてみよう。',
    kaiDefaultSpeech: 'さあ、いっしょに町の環境とこれからを考えよう！',
    kaiStageLines: {
      env_pollution:
        'まずは日本の公害の歴史を知り、産業と自然のつながりを確かめよう！',
      env_protect:
        'きれいな水や空気、生き物を守るための技術やルールづくりを考えよう！',
      env_daily:
        '3Rや省エネなど、毎日の暮らしの中でできる工夫を選んでみよう！',
      env_future:
        '産業の発展と豊かな自然を両立する町のこれからを、みんなで考えよう！',
    },
    defaultStage: 'env_pollution',
    endingStage: 'env_future',
    createInitialStats: createInitialEnvironmentStats,
    formatEndingText: formatEnvironmentEndingText,
    buildQueue: buildEnvironmentQueue,
    resolveQueueEntry: resolveEnvironmentQueueEntry,
  };

export const environmentBook: GameBookModule = {
  id: 'environment',
  mode: MODE_CONFIG,
  scenesMap: ALL_ENVIRONMENT_SCENES_MAP,
  unitStudySummary: UNIT_STUDY_SUMMARY,
  extraMaterials: EXTRA_MATERIALS,
  reviewQuiz: REVIEW_QUIZ,
  extraTrivia: EXTRA_TRIVIA,
};
