import type { GameBookModule, GameModeConfig } from '../../types';
import {
  ALL_TRADE_SCENES_MAP,
  TRADE_GAME_INTRO,
  TRADE_GAME_TITLE,
  TRADE_STAGE_ICONS,
  TRADE_STAGE_LABELS,
  TRADE_STAGE_SUBTITLES,
  TRADE_STAT_META,
  TRADE_STAT_ORDER,
  buildTradeQueue,
  createInitialTradeStats,
  formatTradeEndingText,
  resolveTradeQueueEntry,
} from './scenario';
import {
  EXTRA_MATERIALS,
  EXTRA_TRIVIA,
  REVIEW_QUIZ,
  UNIT_STUDY_SUMMARY,
} from './extras';

export const MODE_CONFIG: GameModeConfig = {
    id: 'trade',
    title: TRADE_GAME_TITLE,
    shortTitle: '貿易（輸入・輸出）',
    icon: '🚢',
    intro: TRADE_GAME_INTRO,
    heroImage: 'assets/books/trade/trade_port_morning.webp',
    endingImage: 'assets/books/trade/trade_fut_next.webp',
    endingImageAlt: '世界とつながる日本の港町',
    themeClass: 'mode-trade',
    guides: [
      { id: 'tsuki', name: 'つき' },
      { id: 'nami', name: 'なみ' },
    ],
    statOrder: TRADE_STAT_ORDER,
    statMeta: TRADE_STAT_META,
    stageLabels: TRADE_STAGE_LABELS,
    stageIcons: TRADE_STAGE_ICONS,
    stageSubtitles: TRADE_STAGE_SUBTITLES,
    stageBadgeTitle: 'ステップのきりかえ',
    stageChapterSuffix: 'のステップ',
    eventSubPrefix: 'の途中で予定外のできごとが起きた！',
    nextLastLabel: '貿易のまとめを見る ▶',
    stopBadge: '貿易ストップ',
    stopBalanceNote:
      '貿易の仕事では、5つの状態のバランスを保つことが大切です。',
    clearBadge: '🎉 貿易の体験 完了！',
    recordClearLabel: '🚢 貿易体験完了',
    recordsEmptyHint:
      'まだプレイのきろくがありません。貿易ゲームブックに挑戦してみよう！',
    summaryJourneyTitle: '貿易のふりかえり',
    kaiEndingSpeech:
      'おつかれさま！輸入と輸出、そして国内で作る力のバランスを考えることが、これからの日本の暮らしと産業につながるんだね！',
    kaiMixedSpeech:
      '上がった状態と下がった状態があるね。貿易でも5つのバランスを考えるのが大切だよ！',
    kaiMaterialSpeech:
      '資料もヒントになるよ！日本の貿易や食べ物の自給率を確かめながら考えてみよう。',
    kaiDefaultSpeech: 'さあ、いっしょに港町から世界とのつながりを体験しよう！',
    kaiStageLines: {
      trade_port:
        'まずは港に集まる品物や身近な朝ごはんから、日本と世界のつながりを知ろう！',
      trade_import:
        '小麦や燃料、服など、外国から買う「輸入」のくふうをいっしょに考えよう！',
      trade_export:
        '自動車や日本の食べもの、海外の工場など、「輸出」のくふうを考えてみよう！',
      trade_future:
        'もしもの備えや環境との両立を考え、これからの日本の貿易の形を選ぼう！',
    },
    defaultStage: 'trade_port',
    endingStage: 'trade_future',
    createInitialStats: createInitialTradeStats,
    formatEndingText: formatTradeEndingText,
    buildQueue: buildTradeQueue,
    resolveQueueEntry: resolveTradeQueueEntry,
  };

export const tradeBook: GameBookModule = {
  id: 'trade',
  mode: MODE_CONFIG,
  scenesMap: ALL_TRADE_SCENES_MAP,
  unitStudySummary: UNIT_STUDY_SUMMARY,
  extraMaterials: EXTRA_MATERIALS,
  reviewQuiz: REVIEW_QUIZ,
  extraTrivia: EXTRA_TRIVIA,
};
