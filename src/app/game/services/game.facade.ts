import { Injectable, inject } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import {
  GameErrorCode,
  GameFinishedSummary,
  TurnResolvedResult,
} from '../models/game.types';
import {
  MemoryGameContract,
  StartGameConfig,
} from '../models/ui-memory-game.contract';
import { BoardFactory } from './board.factory';
import { GameRulesService } from './game-rules.service';
import { GameStateService } from './game-state.service';

@Injectable({ providedIn: 'root' })
export class GameFacade implements MemoryGameContract {
  private readonly boardFactory = inject(BoardFactory);
  private readonly rules = inject(GameRulesService);
  private readonly state = inject(GameStateService);

  private readonly turnResolvedSubject = new Subject<TurnResolvedResult>();
  private readonly gameFinishedSubject = new Subject<GameFinishedSummary>();

  readonly partida = this.state.partida;
  readonly turnResolved$: Observable<TurnResolvedResult> =
    this.turnResolvedSubject.asObservable();
  readonly gameFinished$: Observable<GameFinishedSummary> =
    this.gameFinishedSubject.asObservable();

  startGame(config: StartGameConfig): void {
    this.rules.clearPendingEvaluation();
    const cards = this.boardFactory.createBoard(config.totalPairs);
    this.state.startGame(config.totalPairs, cards);
  }

  selectCard(cardId: string): GameErrorCode | null {
    return this.rules.selectCard(cardId, {
      onTurnResolved: (result) => this.turnResolvedSubject.next(result),
      onGameFinished: (summary) => this.gameFinishedSubject.next(summary),
    });
  }
}
