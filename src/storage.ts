import type {
  ActiveSaveData,
  CompletedRunRecord,
  GameModeId,
  PlayRecords,
  QuizRecord,
  StatKey,
  StatsState,
} from './types';
import { getModeConfig } from './books';

const SAVE_KEYS: Record<GameModeId, string> = {
  rice: 'kome_gamebook_active_save_v1',
  car: 'car_gamebook_active_save_v1',
  news: 'news_gamebook_active_save_v1',
  logistics: 'logistics_gamebook_active_save_v1',
  disaster: 'disaster_gamebook_active_save_v1',
  fishery: 'fishery_gamebook_active_save_v1',
  forestry: 'forestry_gamebook_active_save_v1',
  environment: 'environment_gamebook_active_save_v1',
  trade: 'trade_gamebook_active_save_v1',
};

const RECORDS_KEYS: Record<GameModeId, string> = {
  rice: 'kome_gamebook_records_v1',
  car: 'car_gamebook_records_v1',
  news: 'news_gamebook_records_v1',
  logistics: 'logistics_gamebook_records_v1',
  disaster: 'disaster_gamebook_records_v1',
  fishery: 'fishery_gamebook_records_v1',
  forestry: 'forestry_gamebook_records_v1',
  environment: 'environment_gamebook_records_v1',
  trade: 'trade_gamebook_records_v1',
};

const QUIZ_RECORDS_KEYS: Record<GameModeId, string> = {
  rice: 'kome_gamebook_quiz_v1',
  car: 'car_gamebook_quiz_v1',
  news: 'news_gamebook_quiz_v1',
  logistics: 'logistics_gamebook_quiz_v1',
  disaster: 'disaster_gamebook_quiz_v1',
  fishery: 'fishery_gamebook_quiz_v1',
  forestry: 'forestry_gamebook_quiz_v1',
  environment: 'environment_gamebook_quiz_v1',
  trade: 'trade_gamebook_quiz_v1',
};

const BGM_MUTE_KEY = 'kome_gamebook_bgm_muted_v1';

export function computeTotalScore(
  stats: StatsState,
  gameMode: GameModeId = 'rice'
): number {
  const order = getModeConfig(gameMode).statOrder;
  return order.reduce((sum, key) => sum + (stats[key] ?? 0), 0);
}

export function loadActiveSave(
  gameMode: GameModeId = 'rice'
): ActiveSaveData | null {
  try {
    const raw = window.localStorage.getItem(SAVE_KEYS[gameMode]);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ActiveSaveData;
    if (
      !parsed ||
      parsed.version !== 1 ||
      !Array.isArray(parsed.queue) ||
      parsed.queue.length === 0 ||
      typeof parsed.currentIndex !== 'number' ||
      !parsed.stats
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveActiveRun(
  data: ActiveSaveData,
  gameMode: GameModeId = 'rice'
): void {
  try {
    window.localStorage.setItem(
      SAVE_KEYS[gameMode],
      JSON.stringify({ ...data, gameMode })
    );
  } catch {
    // Ignore quota or private-mode errors gracefully
  }
}

export function clearActiveSave(gameMode: GameModeId = 'rice'): void {
  try {
    window.localStorage.removeItem(SAVE_KEYS[gameMode]);
  } catch {
    // Ignore
  }
}

export function createEmptyRecords(): PlayRecords {
  return {
    version: 1,
    playCount: 0,
    clearCount: 0,
    bestScore: 0,
    history: [],
  };
}

export function loadPlayRecords(gameMode: GameModeId = 'rice'): PlayRecords {
  try {
    const raw = window.localStorage.getItem(RECORDS_KEYS[gameMode]);
    if (!raw) return createEmptyRecords();
    const parsed = JSON.parse(raw) as PlayRecords;
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.history)) {
      return createEmptyRecords();
    }
    return parsed;
  } catch {
    return createEmptyRecords();
  }
}

export function recordCompletedRun(params: {
  gameMode: GameModeId;
  cleared: boolean;
  failedStats: StatKey[];
  experiencedCount: number;
  finalStats: StatsState;
}): PlayRecords {
  const records = loadPlayRecords(params.gameMode);
  const totalScore = computeTotalScore(params.finalStats, params.gameMode);

  const entry: CompletedRunRecord = {
    id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    date: new Date().toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
    cleared: params.cleared,
    failedStats: params.failedStats,
    experiencedCount: params.experiencedCount,
    finalStats: { ...params.finalStats },
    totalScore,
  };

  records.playCount += 1;
  if (params.cleared) {
    records.clearCount += 1;
    if (totalScore > records.bestScore) {
      records.bestScore = totalScore;
    }
  }
  records.history.unshift(entry);
  if (records.history.length > 20) {
    records.history = records.history.slice(0, 20);
  }

  try {
    window.localStorage.setItem(
      RECORDS_KEYS[params.gameMode],
      JSON.stringify(records)
    );
  } catch {
    // Ignore
  }
  return records;
}

export function loadBgmPreference(): boolean {
  try {
    return window.localStorage.getItem(BGM_MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveBgmPreference(muted: boolean): void {
  try {
    window.localStorage.setItem(BGM_MUTE_KEY, muted ? '1' : '0');
  } catch {
    // Ignore
  }
}

export function createEmptyQuizRecord(totalQuestions = 4): QuizRecord {
  return {
    version: 1,
    attempts: 0,
    bestScore: 0,
    totalQuestions,
    lastPlayedAt: null,
  };
}

export function loadQuizRecord(
  gameMode: GameModeId,
  totalQuestions = 4
): QuizRecord {
  try {
    const raw = window.localStorage.getItem(QUIZ_RECORDS_KEYS[gameMode]);
    if (!raw) return createEmptyQuizRecord(totalQuestions);
    const parsed = JSON.parse(raw) as QuizRecord;
    if (!parsed || parsed.version !== 1 || typeof parsed.bestScore !== 'number') {
      return createEmptyQuizRecord(totalQuestions);
    }
    return {
      ...parsed,
      totalQuestions: parsed.totalQuestions || totalQuestions,
    };
  } catch {
    return createEmptyQuizRecord(totalQuestions);
  }
}

export function recordQuizResult(
  gameMode: GameModeId,
  correctCount: number,
  totalQuestions: number
): QuizRecord {
  const rec = loadQuizRecord(gameMode, totalQuestions);
  rec.attempts += 1;
  rec.totalQuestions = totalQuestions;
  if (correctCount > rec.bestScore) {
    rec.bestScore = correctCount;
  }
  rec.lastPlayedAt = new Date().toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  try {
    window.localStorage.setItem(
      QUIZ_RECORDS_KEYS[gameMode],
      JSON.stringify(rec)
    );
  } catch {
    // Ignore
  }
  return rec;
}

const TRIVIA_COLLECTION_KEYS: Record<GameModeId, string> = {
  rice: 'kome_gamebook_trivia_v1',
  car: 'car_gamebook_trivia_v1',
  news: 'news_gamebook_trivia_v1',
  logistics: 'logistics_gamebook_trivia_v1',
  disaster: 'disaster_gamebook_trivia_v1',
  fishery: 'fishery_gamebook_trivia_v1',
  forestry: 'forestry_gamebook_trivia_v1',
  environment: 'environment_gamebook_trivia_v1',
  trade: 'trade_gamebook_trivia_v1',
};

export function loadDiscoveredTrivia(gameMode: GameModeId): string[] {
  try {
    const raw = window.localStorage.getItem(TRIVIA_COLLECTION_KEYS[gameMode]);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === 'string');
  } catch {
    return [];
  }
}

export function recordDiscoveredTrivia(
  gameMode: GameModeId,
  triviaKey: string
): { list: string[]; isNew: boolean } {
  const list = loadDiscoveredTrivia(gameMode);
  if (list.includes(triviaKey)) {
    return { list, isNew: false };
  }
  const next = [...list, triviaKey];
  try {
    window.localStorage.setItem(
      TRIVIA_COLLECTION_KEYS[gameMode],
      JSON.stringify(next)
    );
  } catch {
    // Ignore quota or private-mode errors
  }
  return { list: next, isNew: true };
}

