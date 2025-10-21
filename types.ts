export interface Pipe {
  x: number;
  gapY: number;
  scored: boolean;
}

export interface QuizQuestion {
  question: string;
  answers: string[];
  correctAnswer: string;
}

export enum GameState {
  Start,
  Playing,
  Quiz,
  QuizCorrect,
  QuizIncorrect,
  GameOver,
}