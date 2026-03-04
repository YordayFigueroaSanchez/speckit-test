import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Carta } from '../models/game.models';
import {
  GameErrorCode,
  GameFinishedSummary,
  TurnResolvedResult,
} from '../models/game.types';
import { MemoryCardComponent } from './memory-card.component';
import { GameFacade } from '../services/game.facade';

@Component({
  selector: 'app-memory-game-page',
  standalone: true,
  imports: [
    CommonModule,
    MemoryCardComponent,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './memory-game-page.component.html',
  styleUrl: './memory-game-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MemoryGamePageComponent {
  private readonly facade = inject(GameFacade);

  readonly partida = this.facade.partida;
  readonly cards = computed(() => this.partida()?.cards ?? []);
  readonly moves = computed(() => this.partida()?.moves ?? 0);
  readonly status = computed(() => this.partida()?.status ?? 'en_curso');
  readonly isFinished = computed(() => this.status() === 'finalizada');
  readonly isEvaluating = computed(() => this.partida()?.turn.phase === 'evaluando');

  readonly errorMessage = signal<string | null>(null);
  readonly lastTurnResult = signal<TurnResolvedResult | null>(null);
  readonly gameSummary = signal<GameFinishedSummary | null>(null);

  readonly turnMessage = computed(() => {
    const current = this.partida();
    if (!current) {
      return 'Inicia una partida para comenzar.';
    }

    if (current.status === 'finalizada') {
      return 'Partida finalizada. ¡Buen trabajo!';
    }

    if (current.turn.phase === 'esperando_primera') {
      return 'Selecciona una carta.';
    }

    if (current.turn.phase === 'esperando_segunda') {
      return 'Selecciona una segunda carta.';
    }

    return 'Evaluando jugada...';
  });

  constructor() {
    this.facade.turnResolved$
      .pipe(takeUntilDestroyed())
      .subscribe((result) => {
        this.lastTurnResult.set(result);
      });

    this.facade.gameFinished$
      .pipe(takeUntilDestroyed())
      .subscribe((summary) => {
        this.gameSummary.set(summary);
      });

    this.startNewGame();
  }

  startNewGame(): void {
    this.errorMessage.set(null);
    this.lastTurnResult.set(null);
    this.gameSummary.set(null);
    this.facade.startGame({ totalPairs: 6 });
  }

  onSelectCard(cardId: string): void {
    const error = this.facade.selectCard(cardId);
    if (error) {
      this.errorMessage.set(this.mapError(error));
      return;
    }

    this.errorMessage.set(null);
  }

  canInteract(card: Carta): boolean {
    const current = this.partida();
    if (!current || current.status !== 'en_curso') {
      return false;
    }

    if (current.turn.phase === 'evaluando') {
      return false;
    }

    if (card.state === 'emparejada') {
      return false;
    }

    if (current.turn.firstCardId === card.id && current.turn.phase === 'esperando_segunda') {
      return false;
    }

    return true;
  }

  trackByCardId(_: number, card: Carta): string {
    return card.id;
  }

  private mapError(error: GameErrorCode): string {
    const mapping: Record<GameErrorCode, string> = {
      GAME_NOT_ACTIVE: 'No hay una partida activa.',
      CARD_NOT_FOUND: 'La carta seleccionada no existe.',
      CARD_NOT_INTERACTABLE: 'Esa carta no se puede seleccionar en este momento.',
      TURN_LOCKED: 'Espera a que termine la evaluación del turno.',
    };

    return mapping[error];
  }
}
