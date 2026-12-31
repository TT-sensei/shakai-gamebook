import type { GameBookModule, GameModeConfig } from '../../types';
import {
  ALL_FISHERY_SCENES_MAP,
  FISHERY_GAME_INTRO,
  FISHERY_GAME_TITLE,
  FISHERY_STAGE_ICONS,
  FISHERY_STAGE_LABELS,
  FISHERY_STAGE_SUBTITLES,
  FISHERY_STAT_META,
  FISHERY_STAT_ORDER,
  buildFisheryQueue,
  createInitialFisheryStats,
  formatFisheryEndingText,
  resolveFisheryQueueEntry,
} from './scenario';
import {
  EXTRA_MATERIALS,
  EXTRA_TRIVIA,
  REVIEW_QUIZ,
  UNIT_STUDY_SUMMARY,
} from './extras';

export const MODE_CONFIG: GameModeConfig = {
    id: 'fishery',
    title: FISHERY_GAME_TITLE,
    shortTitle: '水産業',
    icon: '🐟',
    intro: FISHERY_GAME_INTRO,
    heroImage: 'assets/books/fishery/fish_sea_area.webp',
    endingImage: 'assets/books/fishery/fish_deliver_table.webp',
    endingImageAlt: '海のめぐみがならぶ食卓',
    themeClass: 'mode-fishery',
    guides: [
      { id: 'nami', name: 'なみ' },
      { id: 'kai', name: 'かい' },
    ],
    statOrder: FISHERY_STAT_ORDER,
    statMeta: FISHERY_STAT_META,
    stageLabels: FISHERY_STAGE_LABELS,
    stageIcons: FISHERY_STAGE_ICONS,
    stageSubtitles: FISHERY_STAGE_SUBTITLES,
    stageBadgeTitle: 'ステップのきりかえ',
    stageChapterSuffix: 'のステップ',
    eventSubPrefix: 'の途中で予定外のできごとが起きた！',
    nextLastLabel: '水産業のまとめを見る ▶',
    stopBadge: '水産業ストップ',
    stopBalanceNote:
      '水産業では、5つの状態のバランスを保つことが大切です。',
    clearBadge: '🎉 海のめぐみが食卓へ！',
    recordClearLabel: '🐟 食卓へお届け',
    recordsEmptyHint:
      'まだプレイのきろくがありません。水産業ゲームブックに挑戦してみよう！',
    summaryJourneyTitle: '水産業のふりかえり',
    kaiEndingSpeech:
      'おつかれさま！魚をとるだけでなく、育てたり海へかえしたり、新せんさを保って届ける工夫が食卓につながっているんだね！',
    kaiMixedSpeech:
      '上がった状態と下がった状態があるね。水産業も5つのバランスを考えながら判断することが大切だよ！',
    kaiMaterialSpeech:
      '資料もヒントになるよ！漁業の種類や生産量、市場の声を見ながらどうするか考えてみよう。',
    kaiDefaultSpeech: 'さあ、いっしょに水産業の工夫を考えよう！',
    kaiStageLines: {
      fish_sea:
        'まずは海のようすや魚のすむ場所を知ることからスタートだよ！',
      fish_catch_grow:
        'とる漁業だけでなく、ようしょくやさいばい漁業の工夫も考えてみよう！',
      fish_release:
        '育てた魚を海へかえして、これからも魚を食べられる未来を考えよう！',
      fish_deliver:
        'とった魚を新せんに保って、港や市場のセリから食卓へ届けよう！',
    },
    defaultStage: 'fish_sea',
    endingStage: 'fish_deliver',
    createInitialStats: createInitialFisheryStats,
    formatEndingText: formatFisheryEndingText,
    buildQueue: buildFisheryQueue,
    resolveQueueEntry: resolveFisheryQueueEntry,
  };

export const fisheryBook: GameBookModule = {
  id: 'fishery',
  mode: MODE_CONFIG,
  scenesMap: ALL_FISHERY_SCENES_MAP,
  unitStudySummary: UNIT_STUDY_SUMMARY,
  extraMaterials: EXTRA_MATERIALS,
  reviewQuiz: REVIEW_QUIZ,
  extraTrivia: EXTRA_TRIVIA,
};
