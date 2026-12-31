import type { GameBookModule, GameModeConfig } from '../../types';
import {
  ALL_SCENES_MAP,
  GAME_INTRO,
  GAME_TITLE,
  SEASON_ICONS,
  SEASON_LABELS,
  STAT_META,
  STAT_ORDER,
  buildYearQueue,
  createInitialStats,
  formatEndingText,
  resolveQueueEntry,
} from './scenario';
import {
  EXTRA_MATERIALS,
  EXTRA_TRIVIA,
  REVIEW_QUIZ,
  UNIT_STUDY_SUMMARY,
} from './extras';

export const MODE_CONFIG: GameModeConfig = {
    id: 'rice',
    title: GAME_TITLE,
    shortTitle: '米づくり',
    icon: '🌾',
    intro: GAME_INTRO,
    heroImage: 'assets/books/rice/title_hero.webp',
    endingImage: 'assets/books/rice/post_inspection.webp',
    endingImageAlt: '食卓の白いごはん',
    themeClass: 'mode-rice',
    guides: [{ id: 'kai', name: 'かい' }],
    statOrder: STAT_ORDER,
    statMeta: STAT_META,
    stageLabels: SEASON_LABELS,
    stageIcons: SEASON_ICONS,
    stageSubtitles: {
      spring: 'たねまき・田植えの準備をはじめよう！',
      summer: '水管理と草取りで稲をぐんぐん育てよう！',
      autumn: 'いよいよ実りの秋！収穫のタイミングを見きわめよう！',
      post: '乾燥・検査・出荷まで大切な仕事が続くよ！',
    },
    stageBadgeTitle: '季節のきりかえ',
    stageChapterSuffix: 'の章',
    eventSubPrefix: 'の田んぼで思いがけないできごとが起きた！',
    nextLastLabel: '一年のまとめを見る ▶',
    stopBadge: '米づくりストップ',
    stopBalanceNote:
      '米づくりでは、5つの状態のバランスを保つことが大切です。',
    clearBadge: '🎉 一年間の米づくり 完了！',
    recordClearLabel: '🌾 収穫完了',
    recordsEmptyHint:
      'まだプレイのきろくがありません。一年間の米づくりに挑戦してみよう！',
    summaryJourneyTitle: '一年間のふりかえり',
    kaiEndingSpeech:
      '一年間の米づくり、おつかれさま！毎日のくふうと判断が、おいしいお米につながるんだね！',
    kaiMixedSpeech:
      '上がった状態と下がった状態があるね。米づくりはバランスを考えるのが大切なんだね！',
    kaiMaterialSpeech:
      '資料もヒントになるよ！今の田んぼや季節の様子を見ながら、どうするか考えてみよう。',
    kaiDefaultSpeech: 'さあ、米づくりを進めよう！',
    kaiStageLines: {
      spring:
        '春の大切な準備だね。どの進め方にするか、じっくり考えてみよう！',
      summer:
        '夏の稲はぐんぐん育つよ。田んぼの様子を思いうかべながら選んでみよう！',
      autumn:
        'いよいよ実りの秋だね！これまで育てた稲のために、どう判断しよう？',
      post: '収穫のあとも大事な仕事が続くよ。食べる人のことも考えながら選んでみよう！',
    },
    defaultStage: 'spring',
    endingStage: 'post',
    createInitialStats,
    formatEndingText,
    buildQueue: buildYearQueue,
    resolveQueueEntry,
  };

export const riceBook: GameBookModule = {
  id: 'rice',
  mode: MODE_CONFIG,
  scenesMap: ALL_SCENES_MAP,
  unitStudySummary: UNIT_STUDY_SUMMARY,
  extraMaterials: EXTRA_MATERIALS,
  reviewQuiz: REVIEW_QUIZ,
  extraTrivia: EXTRA_TRIVIA,
};
