import { TestBed } from '@angular/core/testing';
import { GameStateService } from './game-state.service';
import { Carta } from '../models/game.models';

describe('GameStateService', () => {
  let service: GameStateService;

  const cards: Carta[] = [
    { id: 'a1', pairId: 'p1', faceValue: '🍎', state: 'boca_abajo', isInteractable: true },
    { id: 'a2', pairId: 'p1', faceValue: '🍎', state: 'boca_abajo', isInteractable: true },
    { id: 'b1', pairId: 'p2', faceValue: '🍇', state: 'boca_abajo', isInteractable: true },
    { id: 'b2', pairId: 'p2', faceValue: '🍇', state: 'boca_abajo', isInteractable: true },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GameStateService);
  });

  it('inicia partida con estado en_curso y cartas boca_abajo', () => {
    service.startGame(2, cards);

    const partida = service.snapshot();
    expect(partida).toBeTruthy();
    expect(partida?.status).toBe('en_curso');
    expect(partida?.totalPairs).toBe(2);
    expect(partida?.cards.every((card) => card.state === 'boca_abajo')).toBeTrue();
    expect(partida?.turn.phase).toBe('esperando_primera');
  });

  it('aplica updatePartida de forma inmutable', () => {
    service.startGame(2, cards);
    const before = service.snapshot();

    service.updatePartida((current) => ({
      ...current,
      moves: current.moves + 1,
    }));

    const after = service.snapshot();
    expect(before?.moves).toBe(0);
    expect(after?.moves).toBe(1);
    expect(before).not.toBe(after);
  });
});
