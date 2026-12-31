export type GameModeId =
  | 'rice'
  | 'car'
  | 'news'
  | 'logistics'
  | 'disaster'
  | 'fishery'
  | 'forestry'
  | 'environment'
  | 'trade';

export type RiceStageId = 'spring' | 'summer' | 'autumn' | 'post';

export type CarStageId =
  | 'planning'
  | 'press'
  | 'welding'
  | 'painting'
  | 'assembly'
  | 'inspection'
  | 'shipping';

export type NewsStageId =
  | 'gathering'
  | 'meeting'
  | 'reporting'
  | 'checking'
  | 'selecting'
  | 'editing'
  | 'broadcasting';

export type LogisticsStageId =
  | 'log_confirm'
  | 'log_method'
  | 'log_combine'
  | 'log_hub'
  | 'log_deliver';

export type DisasterStageId =
  | 'dis_know'
  | 'dis_prepare'
  | 'dis_act'
  | 'dis_help';

export type FisheryStageId =
  | 'fish_sea'
  | 'fish_catch_grow'
  | 'fish_release'
  | 'fish_deliver';

export type ForestryStageId =
  | 'for_know'
  | 'for_grow'
  | 'for_use'
  | 'for_connect';

export type EnvironmentStageId =
  | 'env_pollution'
  | 'env_protect'
  | 'env_daily'
  | 'env_future';

export type TradeStageId =
  | 'trade_port'
  | 'trade_import'
  | 'trade_export'
  | 'trade_future';

export type StageId =
  | RiceStageId
  | CarStageId
  | NewsStageId
  | LogisticsStageId
  | DisasterStageId
  | FisheryStageId
  | ForestryStageId
  | EnvironmentStageId
  | TradeStageId;
export type SeasonId = StageId;

export type RiceStatKey =
  | 'water'
  | 'growth'
  | 'efficiency'
  | 'community'
  | 'quality';

export type CarStatKey =
  | 'quality'
  | 'safety'
  | 'efficiency'
  | 'environment'
  | 'cooperation';

export type NewsStatKey =
  | 'accuracy'
  | 'evidence'
  | 'clarity'
  | 'speed'
  | 'care';

export type LogisticsStatKey =
  | 'reliability'
  | 'time'
  | 'efficiency'
  | 'safety'
  | 'environment';

export type DisasterStatKey =
  | 'preparedness'
  | 'info'
  | 'action'
  | 'mutualHelp'
  | 'safety';

export type FisheryStatKey =
  | 'fishAmount'
  | 'freshness'
  | 'efficiency'
  | 'safety'
  | 'oceanEnv';

export type ForestryStatKey =
  | 'treeGrowth'
  | 'mountainSafety'
  | 'wildlife'
  | 'income'
  | 'community';

export type EnvironmentStatKey =
  | 'airWater'
  | 'wildlife'
  | 'convenience'
  | 'jobs'
  | 'community';

export type TradeStatKey =
  | 'goods'
  | 'priceStability'
  | 'jobs'
  | 'environment'
  | 'worldLink';

export type StatKey =
  | RiceStatKey
  | CarStatKey
  | NewsStatKey
  | LogisticsStatKey
  | DisasterStatKey
  | FisheryStatKey
  | ForestryStatKey
  | EnvironmentStatKey
  | TradeStatKey;

export type GuideId = 'kai' | 'saku' | 'nami' | 'sora' | 'riku' | 'tsuki';
export type KaitoMood = 'neutral' | 'happy' | 'thinking' | 'worried';

export interface GuideInfo {
  id: GuideId;
  name: string;
}

export interface StatMeta {
  key: StatKey;
  label: string;
  shortLabel: string;
  icon: string;
  color: string;
  bgColor: string;
}

export type StatDeltas = Partial<Record<StatKey, number>>;

export interface ChoiceData {
  id: number;
  label: string;
  result: string;
  point: string;
  trivia?: string;
  deltas: StatDeltas;
  replaceAfterQueue?: string[];
}

export type DiagramType =
  | 'land'
  | 'water_growth'
  | 'weather_rice'
  | 'rice_calendar'
  | 'rice_work_hours'
  | 'rice_regions'
  | 'car_materials'
  | 'car_parts'
  | 'car_process_flow'
  | 'car_related_factories'
  | 'car_eco_cars'
  | 'news_compare'
  | 'news_memo'
  | 'news_5w1h'
  | 'news_flow'
  | 'news_media_compare'
  | 'log_voices'
  | 'log_capacity'
  | 'log_methods'
  | 'log_share_chart'
  | 'log_cold_chain'
  | 'log_modal_shift'
  | 'dis_alert_levels'
  | 'dis_rain_river'
  | 'dis_three_helps'
  | 'dis_emergency_kit'
  | 'dis_disaster_types'
  | 'fish_areas'
  | 'fish_production'
  | 'fish_market_voices'
  | 'fish_currents'
  | 'fish_grow_compare'
  | 'fish_route'
  | 'for_japan_forest'
  | 'for_self_sufficiency'
  | 'for_forest_types'
  | 'for_cycle'
  | 'for_green_dam'
  | 'env_four_diseases'
  | 'env_3r'
  | 'env_energy'
  | 'env_coop_roles'
  | 'trade_overview'
  | 'trade_food_self_sufficiency'
  | 'trade_partners_balance'
  | 'trade_future_balance';

export interface MaterialData {
  heading: string;
  text?: string;
  note?: string;
  diagramType?: DiagramType;
}

export interface UnitStudyKeyword {
  term: string;
  meaning: string;
}

export interface UnitStudySummary {
  modeId: GameModeId;
  unitTitle: string;
  keyPoints: string[];
  keywords: UnitStudyKeyword[];
  featuredMaterials: MaterialData[];
}

export interface SceneData {
  id: string;
  season: StageId;
  seasonLabel: string;
  title: string;
  body: string;
  image: string;
  isRandomEvent?: boolean;
  allowedSeasons?: StageId[];
  material?: MaterialData;
  choices: ChoiceData[];
}

export interface ReviewQuizQuestion {
  id: string;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
  image: string;
}

export interface QuizRecord {
  version: number;
  attempts: number;
  bestScore: number;
  totalQuestions: number;
  lastPlayedAt: string | null;
}

export type StatsState = Record<string, number>;

export interface HistoryEntry {
  sceneId: string;
  sceneTitle: string;
  season: StageId;
  isRandomEvent: boolean;
  choiceIndex: number;
  choiceLabel: string;
  deltas: StatDeltas;
  statsAfter: StatsState;
}

export interface ActiveSaveData {
  version: number;
  gameMode?: GameModeId;
  savedAt: string;
  queue: string[];
  currentIndex: number;
  phase: 'choice' | 'result';
  selectedChoiceIndex: number | null;
  stats: StatsState;
  history: HistoryEntry[];
  lastDeltas: StatDeltas | null;
}

export interface CompletedRunRecord {
  id: string;
  date: string;
  cleared: boolean;
  failedStats: StatKey[];
  experiencedCount: number;
  finalStats: StatsState;
  totalScore: number;
}

export interface PlayRecords {
  version: number;
  playCount: number;
  clearCount: number;
  bestScore: number;
  history: CompletedRunRecord[];
}

export type ScreenMode = 'title' | 'playing' | 'gameover' | 'ending' | 'quiz';

export interface GameModeConfig {
  id: GameModeId;
  title: string;
  shortTitle: string;
  icon: string;
  intro: string;
  heroImage: string;
  endingImage: string;
  endingImageAlt: string;
  themeClass: string;
  guides: GuideInfo[];
  statOrder: StatKey[];
  statMeta: Record<string, StatMeta>;
  stageLabels: Record<string, string>;
  stageIcons: Record<string, string>;
  stageSubtitles: Record<string, string>;
  stageBadgeTitle: string;
  stageChapterSuffix: string;
  eventSubPrefix: string;
  nextLastLabel: string;
  stopBadge: string;
  stopBalanceNote: string;
  clearBadge: string;
  recordClearLabel: string;
  recordsEmptyHint: string;
  summaryJourneyTitle: string;
  kaiEndingSpeech: string;
  kaiMixedSpeech: string;
  kaiMaterialSpeech: string;
  kaiDefaultSpeech: string;
  kaiStageLines: Record<string, string>;
  defaultStage: StageId;
  endingStage: StageId;
  createInitialStats: () => StatsState;
  formatEndingText: (experiencedCount: number, randomEventCount?: number) => string;
  buildQueue: () => string[];
  resolveQueueEntry: (entry: string) => SceneData;
}

export interface GameBookModule {
  id: GameModeId;
  mode: GameModeConfig;
  scenesMap: Record<string, SceneData>;
  unitStudySummary: UnitStudySummary;
  extraMaterials: Record<string, MaterialData>;
  reviewQuiz: ReviewQuizQuestion[];
  extraTrivia: Record<string, string>;
}

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    gameMode: GameModeId;
    mode: ScreenMode;
    phase: 'title' | 'choice' | 'result' | 'gameover' | 'ending' | 'quiz';
    score: number;
    lives: number;
    stats: StatsState;
    sceneId: string | null;
    stepIndex: number;
    totalSteps: number;
    experiencedCount: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startMode?(gameMode: GameModeId): void;
  startQuiz?(gameMode?: GameModeId): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
