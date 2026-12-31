import type { GameBookModule, GameModeConfig } from '../../types';
import {
  ALL_NEWS_SCENES_MAP,
  NEWS_GAME_INTRO,
  NEWS_GAME_TITLE,
  NEWS_STAGE_ICONS,
  NEWS_STAGE_LABELS,
  NEWS_STAGE_SUBTITLES,
  NEWS_STAT_META,
  NEWS_STAT_ORDER,
  buildNewsQueue,
  createInitialNewsStats,
  formatNewsEndingText,
  resolveNewsQueueEntry,
} from './scenario';
import {
  EXTRA_MATERIALS,
  EXTRA_TRIVIA,
  REVIEW_QUIZ,
  UNIT_STUDY_SUMMARY,
} from './extras';

export const MODE_CONFIG: GameModeConfig = {
    id: 'news',
    title: NEWS_GAME_TITLE,
    shortTitle: 'ニュースづくり',
    icon: '📺',
    intro: NEWS_GAME_INTRO,
    heroImage: 'assets/books/news/news_gather_seed.webp',
    endingImage: 'assets/books/news/news_cast_before.webp',
    endingImageAlt: 'ニュース放送のスタジオ',
    themeClass: 'mode-news',
    guides: [
      { id: 'nami', name: 'なみ' },
      { id: 'sora', name: 'そら' },
    ],
    statOrder: NEWS_STAT_ORDER,
    statMeta: NEWS_STAT_META,
    stageLabels: NEWS_STAGE_LABELS,
    stageIcons: NEWS_STAGE_ICONS,
    stageSubtitles: NEWS_STAGE_SUBTITLES,
    stageBadgeTitle: 'ステップのきりかえ',
    stageChapterSuffix: 'のステップ',
    eventSubPrefix: 'の途中で予定外のできごとが起きた！',
    nextLastLabel: 'ニュースづくりのまとめを見る ▶',
    stopBadge: 'ニュースづくりストップ',
    stopBalanceNote:
      'ニュースづくりでは、5つの状態のバランスを保つことが大切です。',
    clearBadge: '🎉 ニュース放送 完了！',
    recordClearLabel: '📺 放送完了',
    recordsEmptyHint:
      'まだプレイのきろくがありません。ニュースづくりに挑戦してみよう！',
    summaryJourneyTitle: 'ニュースづくりのふりかえり',
    kaiEndingSpeech:
      '取材から放送まで、おつかれさま！正確さ・根拠・伝わりやすさ・速さ・配慮のバランスが大切なんだね！',
    kaiMixedSpeech:
      '上がった状態と下がった状態があるね。ニュースづくりではバランスを考えることが大切だよ！',
    kaiMaterialSpeech:
      '資料も見ながら考えてみよう！どんな情報が必要か、くらべてみると見えてくるよ。',
    kaiDefaultSpeech: 'さあ、いっしょにニュースづくりを進めよう！',
    kaiStageLines: {
      gathering:
        'ニュースづくりのスタートだよ！どんな情報をどう集めるか、いっしょに考えよう！',
      meeting:
        '集めた情報をもとに話し合う編集会議だね。視聴者に何をどう届けるか考えよう！',
      reporting:
        '現場での取材だよ！事実や映像、相手の話など、何を集めるか選んでみよう！',
      checking:
        '聞いた話や数字を確かめるステップだよ。根拠や出どころをしっかり確認しよう！',
      selecting:
        'たくさんの取材メモから記事にする情報を選ぶよ。中心になる事実を見きわめよう！',
      editing:
        '原稿・チェック・下読み・見出しづくり！わかりやすく正確に整える大事な工程だよ！',
      broadcasting:
        'いよいよ発信と放送のあとまで！速さ・正確さ・配慮のバランスを考えて判断しよう！',
    },
    defaultStage: 'gathering',
    endingStage: 'broadcasting',
    createInitialStats: createInitialNewsStats,
    formatEndingText: formatNewsEndingText,
    buildQueue: buildNewsQueue,
    resolveQueueEntry: resolveNewsQueueEntry,
  };

export const newsBook: GameBookModule = {
  id: 'news',
  mode: MODE_CONFIG,
  scenesMap: ALL_NEWS_SCENES_MAP,
  unitStudySummary: UNIT_STUDY_SUMMARY,
  extraMaterials: EXTRA_MATERIALS,
  reviewQuiz: REVIEW_QUIZ,
  extraTrivia: EXTRA_TRIVIA,
};
