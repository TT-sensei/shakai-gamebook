import type { GameBookModule, GameModeConfig } from '../../types';
import {
  ALL_LOGISTICS_SCENES_MAP,
  LOGISTICS_GAME_INTRO,
  LOGISTICS_GAME_TITLE,
  LOGISTICS_STAGE_ICONS,
  LOGISTICS_STAGE_LABELS,
  LOGISTICS_STAGE_SUBTITLES,
  LOGISTICS_STAT_META,
  LOGISTICS_STAT_ORDER,
  buildLogisticsQueue,
  createInitialLogisticsStats,
  formatLogisticsEndingText,
  resolveLogisticsQueueEntry,
} from './scenario';
import {
  EXTRA_MATERIALS,
  EXTRA_TRIVIA,
  REVIEW_QUIZ,
  UNIT_STUDY_SUMMARY,
} from './extras';

export const MODE_CONFIG: GameModeConfig = {
    id: 'logistics',
    title: LOGISTICS_GAME_TITLE,
    shortTitle: '運輸・物流',
    icon: '🚚',
    intro: LOGISTICS_GAME_INTRO,
    heroImage: 'assets/books/logistics/log_method_compare.webp',
    endingImage: 'assets/books/logistics/log_deliver_shop.webp',
    endingImageAlt: 'お店に届いたみかん',
    themeClass: 'mode-logistics',
    guides: [
      { id: 'nami', name: 'なみ' },
      { id: 'riku', name: 'りく' },
    ],
    statOrder: LOGISTICS_STAT_ORDER,
    statMeta: LOGISTICS_STAT_META,
    stageLabels: LOGISTICS_STAGE_LABELS,
    stageIcons: LOGISTICS_STAGE_ICONS,
    stageSubtitles: LOGISTICS_STAGE_SUBTITLES,
    stageBadgeTitle: 'ステップのきりかえ',
    stageChapterSuffix: 'のステップ',
    eventSubPrefix: 'の途中で予定外のできごとが起きた！',
    nextLastLabel: '物流のまとめを見る ▶',
    stopBadge: '運輸・物流ストップ',
    stopBalanceNote:
      '運輸・物流では、5つの状態のバランスを保つことが大切です。',
    clearBadge: '🎉 荷物の配送 完了！',
    recordClearLabel: '🚚 配送完了',
    recordsEmptyHint:
      'まだプレイのきろくがありません。運輸・物流の計画に挑戦してみよう！',
    summaryJourneyTitle: '運輸・物流のふりかえり',
    kaiEndingSpeech:
      '無事に届けられたね！運ぶもの・量・距離・時期に合わせて、安全と環境のバランスを考えるのが大切なんだね！',
    kaiMixedSpeech:
      '上がった状態と下がった状態があるね。物流では5つのバランスを考えるのが大切だよ！',
    kaiMaterialSpeech:
      '資料も参考にしてみよう！運ぶものや輸送方法の特徴を比べると、選びやすくなるよ。',
    kaiDefaultSpeech: 'さあ、荷物を届ける計画をいっしょに考えよう！',
    kaiStageLines: {
      log_confirm:
        'まずは荷物の量・届け先・必要な時期の確認からスタートだよ！',
      log_method:
        'トラック・鉄道・船・飛行機、それぞれの得意なことを比べて選んでみよう！',
      log_combine:
        '長距離から最後の区間まで、輸送方法をうまくつなぐ工夫を考えよう！',
      log_hub:
        '物流センターでの仕分けや日程調整がスムーズな配送のカギだよ！',
      log_deliver:
        'いよいよ届けるステップ！安全やくらしとのつながりも考えて判断しよう！',
    },
    defaultStage: 'log_confirm',
    endingStage: 'log_deliver',
    createInitialStats: createInitialLogisticsStats,
    formatEndingText: formatLogisticsEndingText,
    buildQueue: buildLogisticsQueue,
    resolveQueueEntry: resolveLogisticsQueueEntry,
  };

export const logisticsBook: GameBookModule = {
  id: 'logistics',
  mode: MODE_CONFIG,
  scenesMap: ALL_LOGISTICS_SCENES_MAP,
  unitStudySummary: UNIT_STUDY_SUMMARY,
  extraMaterials: EXTRA_MATERIALS,
  reviewQuiz: REVIEW_QUIZ,
  extraTrivia: EXTRA_TRIVIA,
};
