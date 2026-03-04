export type CartaState = 'boca_abajo' | 'boca_arriba' | 'emparejada';

export type TurnoPhase = 'esperando_primera' | 'esperando_segunda' | 'evaluando';

export type PartidaStatus = 'en_curso' | 'finalizada';

export type GameErrorCode =
  | 'GAME_NOT_ACTIVE'
  | 'CARD_NOT_FOUND'
  | 'CARD_NOT_INTERACTABLE'
  | 'TURN_LOCKED';

export interface TurnResolvedResult {
  isMatch: boolean;
  firstCardId: string;
  secondCardId: string;
  moves: number;
}

export interface GameFinishedSummary {
  totalMoves: number;
  totalPairs: number;
  completedAt: number;
}
