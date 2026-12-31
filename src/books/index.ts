import type {
  ChoiceData,
  GameBookModule,
  GameModeConfig,
  GameModeId,
  MaterialData,
  ReviewQuizQuestion,
  SceneData,
  UnitStudySummary,
} from '../types';
import { riceBook } from './rice';
import { carBook } from './car';
import { newsBook } from './news';
import { logisticsBook } from './logistics';
import { disasterBook } from './disaster';
import { fisheryBook } from './fishery';
import { forestryBook } from './forestry';
import { environmentBook } from './environment';
import { tradeBook } from './trade';

export { STAT_INITIAL, STAT_MAX, STAT_MIN } from './rice/scenario';

export const GAME_MODE_ORDER: GameModeId[] = [
  'rice',
  'car',
  'news',
  'logistics',
  'disaster',
  'fishery',
  'forestry',
  'environment',
  'trade',
];

export const GAME_BOOKS: Record<GameModeId, GameBookModule> = {
  rice: riceBook,
  car: carBook,
  news: newsBook,
  logistics: logisticsBook,
  disaster: disasterBook,
  fishery: fisheryBook,
  forestry: forestryBook,
  environment: environmentBook,
  trade: tradeBook,
};

export function getBook(modeId: GameModeId): GameBookModule {
  return GAME_BOOKS[modeId];
}

export function getModeConfig(modeId: GameModeId): GameModeConfig {
  return GAME_BOOKS[modeId].mode;
}

export const REVIEW_QUIZZES: Record<GameModeId, ReviewQuizQuestion[]> = {
  rice: riceBook.reviewQuiz,
  car: carBook.reviewQuiz,
  news: newsBook.reviewQuiz,
  logistics: logisticsBook.reviewQuiz,
  disaster: disasterBook.reviewQuiz,
  fishery: fisheryBook.reviewQuiz,
  forestry: forestryBook.reviewQuiz,
  environment: environmentBook.reviewQuiz,
  trade: tradeBook.reviewQuiz,
};

export const UNIT_STUDY_SUMMARIES: Record<GameModeId, UnitStudySummary> = {
  rice: riceBook.unitStudySummary,
  car: carBook.unitStudySummary,
  news: newsBook.unitStudySummary,
  logistics: logisticsBook.unitStudySummary,
  disaster: disasterBook.unitStudySummary,
  fishery: fisheryBook.unitStudySummary,
  forestry: forestryBook.unitStudySummary,
  environment: environmentBook.unitStudySummary,
  trade: tradeBook.unitStudySummary,
};

const ALL_EXTRA_MATERIALS: Record<string, MaterialData> = Object.assign(
  {},
  ...GAME_MODE_ORDER.map((id) => GAME_BOOKS[id].extraMaterials)
);

const ALL_EXTRA_TRIVIA: Record<string, string> = Object.assign(
  {},
  ...GAME_MODE_ORDER.map((id) => GAME_BOOKS[id].extraTrivia)
);

export function getTriviaKey(sceneId: string, choiceId: number): string {
  return `${sceneId}:${choiceId}`;
}

export function getEnrichedChoiceTrivia(
  sceneId: string,
  choice: ChoiceData
): string | undefined {
  if (choice.trivia && choice.trivia.trim().length > 0) {
    return choice.trivia;
  }
  return ALL_EXTRA_TRIVIA[getTriviaKey(sceneId, choice.id)];
}

export function getEnrichedSceneMaterial(
  scene: SceneData
): MaterialData | undefined {
  if (scene.material) {
    return scene.material;
  }
  return ALL_EXTRA_MATERIALS[scene.id];
}

export interface TriviaCatalogItem {
  key: string;
  sceneId: string;
  sceneTitle: string;
  stageLabel: string;
  choiceId: number;
  choiceLabel: string;
  trivia: string;
}

const catalogCache: Partial<Record<GameModeId, TriviaCatalogItem[]>> = {};

export function getModeTriviaCatalog(modeId: GameModeId): TriviaCatalogItem[] {
  const cached = catalogCache[modeId];
  if (cached) return cached;

  const scenesMap = GAME_BOOKS[modeId].scenesMap;
  const items: TriviaCatalogItem[] = [];
  for (const scene of Object.values(scenesMap)) {
    for (const ch of scene.choices) {
      const trivia = getEnrichedChoiceTrivia(scene.id, ch);
      if (trivia) {
        items.push({
          key: getTriviaKey(scene.id, ch.id),
          sceneId: scene.id,
          sceneTitle: scene.title,
          stageLabel: scene.seasonLabel,
          choiceId: ch.id,
          choiceLabel: ch.label,
          trivia,
        });
      }
    }
  }
  catalogCache[modeId] = items;
  return items;
}
