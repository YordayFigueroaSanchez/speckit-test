import { Injectable } from '@angular/core';
import { Carta } from '../models/game.models';

const DEFAULT_FACE_VALUES = [
  '🍎',
  '🍇',
  '🍓',
  '🍍',
  '🍉',
  '🍒',
  '🥝',
  '🍑',
  '🍋',
  '🍐',
  '🥥',
  '🫐',
];

@Injectable({ providedIn: 'root' })
export class BoardFactory {
  createBoard(totalPairs: number): Carta[] {
    const normalizedPairs = Math.max(2, totalPairs);
    const sourceValues = DEFAULT_FACE_VALUES.slice(0, normalizedPairs);
    const cards: Carta[] = [];

    sourceValues.forEach((faceValue, index) => {
      const pairId = `pair-${index + 1}`;
      cards.push(this.createCard(`${pairId}-a`, pairId, faceValue));
      cards.push(this.createCard(`${pairId}-b`, pairId, faceValue));
    });

    return this.shuffle(cards).map((card) => ({
      ...card,
      state: 'boca_abajo',
      isInteractable: true,
    }));
  }

  private createCard(id: string, pairId: string, faceValue: string): Carta {
    return {
      id,
      pairId,
      faceValue,
      state: 'boca_abajo',
      isInteractable: true,
    };
  }

  private shuffle(cards: Carta[]): Carta[] {
    const shuffled = [...cards];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      const temp = shuffled[index];
      shuffled[index] = shuffled[randomIndex];
      shuffled[randomIndex] = temp;
    }
    return shuffled;
  }
}
