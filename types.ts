export type SceneLayoutMode = 'center-bottom-anchor' | 'relative-container';

export type LanguageCode = "es" | "it" | "de";

export interface SceneItem {
  id: string;
  wordForeign: string;
  wordEnglish: string;
  emoji: string;
  color: string;
  position: { x: number; y: number };
  zIndex?: number;
  scale?: number;

  translations?: Partial<Record<LanguageCode, string>>;
}

export interface MicroQuestionOption {
  id: string;
  label: string;
  isCorrect: boolean;

  translations?: Partial<Record<LanguageCode, string>>;
}

export interface MicroQuestion {
  question: string;

  translations?: Partial<Record<LanguageCode, string>>;

  options: MicroQuestionOption[];
}

export interface Rule {
  type: "orderConstraint";
  beforeItemId: string;
  afterItemId: string;
  message: string;

  translations?: Partial<Record<LanguageCode, string>>;
}

export interface SceneConfig {
  id: string;
  title: string;
  backgroundImage: string;
  baseDescription: string;

  translations?: Partial<Record<LanguageCode, string>>;

  items: SceneItem[];
  microQuestion: MicroQuestion;
  rules?: Rule[];
  character?: 'kid-dressing' | 'meal-table';
  layoutMode?: SceneLayoutMode;
}

export enum GameStatus {
  PLAYING = 'PLAYING',
  QUIZ = 'QUIZ',
  COMPLETED = 'COMPLETED'
}
