import {
  GameErrorCode,
  GameFinishedSummary,
  TurnResolvedResult,
} from './game.types';

export interface StartGameConfig {
  totalPairs: number;
}

export interface MemoryGameEvents {
  onTurnResolved?: (result: TurnResolvedResult) => void;
  onGameFinished?: (summary: GameFinishedSummary) => void;
}

export interface MemoryGameContract {
  startGame(config: StartGameConfig): void;
  selectCard(cardId: string): GameErrorCode | null;
}
