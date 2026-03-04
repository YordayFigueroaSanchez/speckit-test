import { Injectable, Signal, signal } from '@angular/core';
import { Carta, Partida, Turno } from '../models/game.models';

@Injectable({ providedIn: 'root' })
export class GameStateService {
  private readonly partidaSignal = signal<Partida | null>(null);

  readonly partida: Signal<Partida | null> = this.partidaSignal.asReadonly();

  startGame(totalPairs: number, cards: Carta[]): void {
    const now = Date.now();
    const turn: Turno = {
      phase: 'esperando_primera',
      firstCardId: null,
      secondCardId: null,
      startedAt: now,
    };

    this.partidaSignal.set({
      id: `partida-${now}`,
      status: 'en_curso',
      cards: cards.map((card) => ({ ...card, isInteractable: true })),
      turn,
      moves: 0,
      matchedPairs: 0,
      totalPairs,
    });
  }

  snapshot(): Partida | null {
    return this.partidaSignal();
  }

  updatePartida(updater: (partida: Partida) => Partida): void {
    const current = this.partidaSignal();
    if (!current) {
      return;
    }

    this.partidaSignal.set(updater(this.clonePartida(current)));
  }

  private clonePartida(partida: Partida): Partida {
    return {
      ...partida,
      cards: partida.cards.map((card) => ({ ...card })),
      turn: { ...partida.turn },
    };
  }
}
