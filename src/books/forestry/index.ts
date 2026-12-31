import type { GameBookModule, GameModeConfig } from '../../types';
import {
  ALL_FORESTRY_SCENES_MAP,
  FORESTRY_GAME_INTRO,
  FORESTRY_GAME_TITLE,
  FORESTRY_STAGE_ICONS,
  FORESTRY_STAGE_LABELS,
  FORESTRY_STAGE_SUBTITLES,
  FORESTRY_STAT_META,
  FORESTRY_STAT_ORDER,
  buildForestryQueue,
  createInitialForestryStats,
  formatForestryEndingText,
  resolveForestryQueueEntry,
} from './scenario';
import {
  EXTRA_MATERIALS,
  EXTRA_TRIVIA,
  REVIEW_QUIZ,
  UNIT_STUDY_SUMMARY,
} from './extras';

export const MODE_CONFIG: GameModeConfig = {
    id: 'forestry',
    title: FORESTRY_GAME_TITLE,
    shortTitle: '林業',
    icon: '🌲',
    intro: FORESTRY_GAME_INTRO,
    heroImage: 'assets/books/forestry/for_know_forest.webp',
    endingImage: 'assets/books/forestry/for_connect_future.webp',
    endingImageAlt: '森と村を次の世代へつなぐようす',
    themeClass: 'mode-forestry',
    guides: [
      { id: 'riku', name: 'りく' },
      { id: 'tsuki', name: 'つき' },
    ],
    statOrder: FORESTRY_STAT_ORDER,
    statMeta: FORESTRY_STAT_META,
    stageLabels: FORESTRY_STAGE_LABELS,
    stageIcons: FORESTRY_STAGE_ICONS,
    stageSubtitles: FORESTRY_STAGE_SUBTITLES,
    stageBadgeTitle: 'ステップのきりかえ',
    stageChapterSuffix: 'のステップ',
    eventSubPrefix: 'の途中で予定外のできごとが起きた！',
    nextLastLabel: '林業のまとめを見る ▶',
    stopBadge: '林業ストップ',
    stopBalanceNote:
      '林業では、5つの状態のバランスを保つことが大切です。',
    clearBadge: '🎉 豊かな森を次の世代へ！',
    recordClearLabel: '🌲 森づくり完了',
    recordsEmptyHint:
      'まだプレイのきろくがありません。林業ゲームブックに挑戦してみよう！',
    summaryJourneyTitle: '林業のふりかえり',
    kaiEndingSpeech:
      '何十年もの森づくり、おつかれさま！木を育てて切って使い、また植えてつなぐ工夫が豊かな森と暮らしを守っているんだね！',
    kaiMixedSpeech:
      '上がった状態と下がった状態があるね。林業も木を切って使うことと森を守ることのバランスが大切だよ！',
    kaiMaterialSpeech:
      '資料もヒントになるよ！日本の森林のはたらきや木材自給率を見ながら考えてみよう。',
    kaiDefaultSpeech: 'さあ、いっしょに何十年もかかる森づくりを考えよう！',
    kaiStageLines: {
      for_know:
        'まずは日本の森林のはたらきや、山の地形・木の種類を知ることから始めよう！',
      for_grow:
        '苗木を植えてから下刈りや間伐まで、何十年もかけて森を育てる工夫を考えよう！',
      for_use:
        '立派に育った木を安全に切って、くらしに役立つ国産材を届ける方法を考えよう！',
      for_connect:
        '切ったあとの山にまた苗木を植え、森と村を次の世代へつなぐ工夫を選ぼう！',
    },
    defaultStage: 'for_know',
    endingStage: 'for_connect',
    createInitialStats: createInitialForestryStats,
    formatEndingText: formatForestryEndingText,
    buildQueue: buildForestryQueue,
    resolveQueueEntry: resolveForestryQueueEntry,
  };

export const forestryBook: GameBookModule = {
  id: 'forestry',
  mode: MODE_CONFIG,
  scenesMap: ALL_FORESTRY_SCENES_MAP,
  unitStudySummary: UNIT_STUDY_SUMMARY,
  extraMaterials: EXTRA_MATERIALS,
  reviewQuiz: REVIEW_QUIZ,
  extraTrivia: EXTRA_TRIVIA,
};
