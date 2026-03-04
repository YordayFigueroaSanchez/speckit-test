import { Injectable } from '@angular/core';
import { Carta, Partida } from '../models/game.models';
import {
  GameErrorCode,
  GameFinishedSummary,
  TurnResolvedResult,
} from '../models/game.types';
import { MemoryGameEvents } from '../models/ui-memory-game.contract';
import { GameStateService } from './game-state.service';

@Injectable({ providedIn: 'root' })
export class GameRulesService {
  private mismatchTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(private readonly state: GameStateService) {}

  clearPendingEvaluation(): void {
    if (this.mismatchTimer) {
      clearTimeout(this.mismatchTimer);
      this.mismatchTimer = null;
    }
  }

  selectCard(cardId: string, events: MemoryGameEvents = {}): GameErrorCode | null {
    const partida = this.state.snapshot();
    if (!partida || partida.status !== 'en_curso') {
      return 'GAME_NOT_ACTIVE';
    }

    if (partida.turn.phase === 'evaluando') {
      return 'TURN_LOCKED';
    }

    const selectedCard = partida.cards.find((card) => card.id === cardId);
    if (!selectedCard) {
      return 'CARD_NOT_FOUND';
    }

    if (selectedCard.state === 'emparejada') {
      return 'CARD_NOT_INTERACTABLE';
    }

    if (partida.turn.phase === 'esperando_primera') {
      if (selectedCard.state !== 'boca_abajo') {
        return 'CARD_NOT_INTERACTABLE';
      }

      this.state.updatePartida((current) => ({
        ...current,
        cards: this.withCardState(current.cards, cardId, 'boca_arriba'),
        turn: {
          ...current.turn,
          phase: 'esperando_segunda',
          firstCardId: cardId,
          secondCardId: null,
          startedAt: Date.now(),
        },
      }));

      return null;
    }

    const firstCardId = partida.turn.firstCardId;
    if (!firstCardId || firstCardId === cardId) {
      return 'CARD_NOT_INTERACTABLE';
    }

    if (selectedCard.state !== 'boca_abajo') {
      return 'CARD_NOT_INTERACTABLE';
    }

    this.state.updatePartida((current) => ({
      ...current,
      cards: this.withCardState(current.cards, cardId, 'boca_arriba'),
      moves: current.moves + 1,
      turn: {
        ...current.turn,
        phase: 'evaluando',
        secondCardId: cardId,
      },
    }));

    const evaluatingSnapshot = this.state.snapshot();
    if (!evaluatingSnapshot) {
      return null;
    }

    const firstCard = evaluatingSnapshot.cards.find((card) => card.id === firstCardId);
    const secondCard = evaluatingSnapshot.cards.find((card) => card.id === cardId);
    if (!firstCard || !secondCard) {
      return 'CARD_NOT_FOUND';
    }

    const turnResult: TurnResolvedResult = {
      isMatch: firstCard.pairId === secondCard.pairId,
      firstCardId,
      secondCardId: cardId,
      moves: evaluatingSnapshot.moves,
    };

    if (turnResult.isMatch) {
      this.state.updatePartida((current) => {
        const cards = this.withCardStates(current.cards, [firstCardId, cardId], 'emparejada');
        const matchedPairs = current.matchedPairs + 1;
        const isFinished = matchedPairs === current.totalPairs;

        return {
          ...current,
          cards,
          matchedPairs,
          status: isFinished ? 'finalizada' : current.status,
          turn: {
            phase: 'esperando_primera',
            firstCardId: null,
            secondCardId: null,
            startedAt: Date.now(),
          },
        };
      });

      events.onTurnResolved?.(turnResult);

      const finishedSnapshot = this.state.snapshot();
      if (finishedSnapshot?.status === 'finalizada') {
        events.onGameFinished?.(this.buildSummary(finishedSnapshot));
      }

      return null;
    }

    this.clearPendingEvaluation();
    this.mismatchTimer = setTimeout(() => {
      this.state.updatePartida((current) => ({
        ...current,
        cards: this.withCardStates(current.cards, [firstCardId, cardId], 'boca_abajo'),
        turn: {
          phase: 'esperando_primera',
          firstCardId: null,
          secondCardId: null,
          startedAt: Date.now(),
        },
      }));

      events.onTurnResolved?.(turnResult);
      this.mismatchTimer = null;
    }, 700);

    return null;
  }

  private withCardState(
    cards: Carta[],
    cardId: string,
    state: Carta['state'],
  ): Carta[] {
    return cards.map((card) => {
      if (card.id !== cardId) {
        return {
          ...card,
          isInteractable: card.state !== 'emparejada',
        };
      }

      return {
        ...card,
        state,
        isInteractable: state !== 'emparejada',
      };
    });
  }

  private withCardStates(
    cards: Carta[],
    cardIds: string[],
    state: Carta['state'],
  ): Carta[] {
    const idSet = new Set(cardIds);
    return cards.map((card) => {
      if (!idSet.has(card.id)) {
        return {
          ...card,
          isInteractable: card.state !== 'emparejada',
        };
      }

      return {
        ...card,
        state,
        isInteractable: state !== 'emparejada',
      };
    });
  }

  private buildSummary(partida: Partida): GameFinishedSummary {
    return {
      totalMoves: partida.moves,
      totalPairs: partida.totalPairs,
      completedAt: Date.now(),
    };
  }
}
