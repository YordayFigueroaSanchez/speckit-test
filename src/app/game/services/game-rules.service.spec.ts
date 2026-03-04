import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { GameRulesService } from './game-rules.service';
import { GameStateService } from './game-state.service';
import { Carta } from '../models/game.models';

describe('GameRulesService', () => {
  let rules: GameRulesService;
  let state: GameStateService;

  const cards: Carta[] = [
    { id: 'c1', pairId: 'p1', faceValue: '🍎', state: 'boca_abajo', isInteractable: true },
    { id: 'c2', pairId: 'p2', faceValue: '🍇', state: 'boca_abajo', isInteractable: true },
    { id: 'c3', pairId: 'p1', faceValue: '🍎', state: 'boca_abajo', isInteractable: true },
    { id: 'c4', pairId: 'p2', faceValue: '🍇', state: 'boca_abajo', isInteractable: true },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({});
    rules = TestBed.inject(GameRulesService);
    state = TestBed.inject(GameStateService);
    state.startGame(2, cards);
  });

  it('voltea primera carta y pasa a esperando_segunda', () => {
    const error = rules.selectCard('c1');

    const partida = state.snapshot();
    expect(error).toBeNull();
    expect(partida?.turn.phase).toBe('esperando_segunda');
    expect(partida?.turn.firstCardId).toBe('c1');
    expect(partida?.cards.find((card) => card.id === 'c1')?.state).toBe('boca_arriba');
  });

  it('marca pareja correcta como emparejada', () => {
    rules.selectCard('c1');
    const turnResolved = jasmine.createSpy('turnResolved');

    const error = rules.selectCard('c3', {
      onTurnResolved: turnResolved,
    });

    const partida = state.snapshot();
    expect(error).toBeNull();
    expect(partida?.matchedPairs).toBe(1);
    expect(partida?.cards.find((card) => card.id === 'c1')?.state).toBe('emparejada');
    expect(partida?.cards.find((card) => card.id === 'c3')?.state).toBe('emparejada');
    expect(turnResolved).toHaveBeenCalled();
  });

  it('re-oculta cartas cuando no hay pareja', fakeAsync(() => {
    rules.selectCard('c1');
    const turnResolved = jasmine.createSpy('turnResolved');

    const error = rules.selectCard('c2', {
      onTurnResolved: turnResolved,
    });

    expect(error).toBeNull();
    expect(state.snapshot()?.turn.phase).toBe('evaluando');

    tick(700);

    const partida = state.snapshot();
    expect(partida?.turn.phase).toBe('esperando_primera');
    expect(partida?.cards.find((card) => card.id === 'c1')?.state).toBe('boca_abajo');
    expect(partida?.cards.find((card) => card.id === 'c2')?.state).toBe('boca_abajo');
    expect(turnResolved).toHaveBeenCalled();
  }));

  it('bloquea interacción si turno está en evaluación', () => {
    rules.selectCard('c1');
    rules.selectCard('c2');

    const error = rules.selectCard('c3');
    expect(error).toBe('TURN_LOCKED');
  });
});
