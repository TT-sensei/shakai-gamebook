import type { GameBookModule, GameModeConfig } from '../../types';
import {
  ALL_CAR_SCENES_MAP,
  CAR_GAME_INTRO,
  CAR_GAME_TITLE,
  CAR_STAGE_ICONS,
  CAR_STAGE_LABELS,
  CAR_STAGE_SUBTITLES,
  CAR_STAT_META,
  CAR_STAT_ORDER,
  buildCarQueue,
  createInitialCarStats,
  formatCarEndingText,
  resolveCarQueueEntry,
} from './scenario';
import {
  EXTRA_MATERIALS,
  EXTRA_TRIVIA,
  REVIEW_QUIZ,
  UNIT_STUDY_SUMMARY,
} from './extras';

export const MODE_CONFIG: GameModeConfig = {
    id: 'car',
    title: CAR_GAME_TITLE,
    shortTitle: '自動車づくり',
    icon: '🚗',
    intro: CAR_GAME_INTRO,
    heroImage: 'assets/books/car/car_ship_transport.webp',
    endingImage: 'assets/books/car/car_inspect_final.webp',
    endingImageAlt: '完成したクルマ',
    themeClass: 'mode-car',
    guides: [{ id: 'kai', name: 'かい' }],
    statOrder: CAR_STAT_ORDER,
    statMeta: CAR_STAT_META,
    stageLabels: CAR_STAGE_LABELS,
    stageIcons: CAR_STAGE_ICONS,
    stageSubtitles: CAR_STAGE_SUBTITLES,
    stageBadgeTitle: '工程のきりかえ',
    stageChapterSuffix: 'の工程',
    eventSubPrefix: 'の工程で思いがけないできごとが起きた！',
    nextLastLabel: 'クルマづくりのまとめを見る ▶',
    stopBadge: '自動車づくりストップ',
    stopBalanceNote:
      '自動車づくりでは、5つの状態のバランスを保つことが大切です。',
    clearBadge: '🎉 一台のクルマ 完成！',
    recordClearLabel: '🚗 完成・出荷',
    recordsEmptyHint:
      'まだプレイのきろくがありません。一台のクルマづくりに挑戦してみよう！',
    summaryJourneyTitle: 'クルマづくりのふりかえり',
    kaiEndingSpeech:
      '一台のクルマが完成したね！おつかれさま！たくさんの人の工夫と協力でクルマができているんだね！',
    kaiMixedSpeech:
      '上がった状態と下がった状態があるね。自動車づくりもバランスを考えるのが大切なんだね！',
    kaiMaterialSpeech:
      '資料もヒントになるよ！世界とのつながりや工場の工夫を思いうかべながら考えてみよう。',
    kaiDefaultSpeech: 'さあ、自動車づくりを進めよう！',
    kaiStageLines: {
      planning:
        'クルマづくりのスタートだよ！使う人や材料・部品のことを考えて選んでみよう！',
      press:
        '大きな鋼板から部品をつくるプレス工程だね。材料や加工の工夫を考えてみよう！',
      welding:
        '部品をつないで車体の形にする溶接工程だよ。品質と効率のバランスを考えよう！',
      painting:
        '車体をきれいに塗る塗装工程だね。どんな進め方がよいか考えてみよう！',
      assembly:
        'たくさんの部品を取りつける組立工程だよ！人と機械の協力がポイントだね！',
      inspection:
        '完成車をしっかり調べる検査工程だよ！安全や環境への配慮も考えてみよう！',
      shipping:
        'いよいよ出荷の工程だね！届ける計画や次のクルマづくりへのつながりを考えよう！',
    },
    defaultStage: 'planning',
    endingStage: 'shipping',
    createInitialStats: createInitialCarStats,
    formatEndingText: formatCarEndingText,
    buildQueue: buildCarQueue,
    resolveQueueEntry: resolveCarQueueEntry,
  };

export const carBook: GameBookModule = {
  id: 'car',
  mode: MODE_CONFIG,
  scenesMap: ALL_CAR_SCENES_MAP,
  unitStudySummary: UNIT_STUDY_SUMMARY,
  extraMaterials: EXTRA_MATERIALS,
  reviewQuiz: REVIEW_QUIZ,
  extraTrivia: EXTRA_TRIVIA,
};
