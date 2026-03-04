import { CartaState, PartidaStatus, TurnoPhase } from './game.types';

export interface Carta {
  id: string;
  pairId: string;
  faceValue: string;
  state: CartaState;
  isInteractable: boolean;
}

export interface Turno {
  phase: TurnoPhase;
  firstCardId: string | null;
  secondCardId: string | null;
  startedAt: number;
}

export interface Partida {
  id: string;
  status: PartidaStatus;
  cards: Carta[];
  turn: Turno;
  moves: number;
  matchedPairs: number;
  totalPairs: number;
}
