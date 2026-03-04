import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Carta } from '../models/game.models';

@Component({
  selector: 'app-memory-card',
  standalone: true,
  templateUrl: './memory-card.component.html',
  styles: [
    `
      .memory-card {
        width: 100%;
        min-height: 72px;
        border-radius: 0.75rem;
        border: 1px solid #d1d5db;
        background: #ffffff;
        font-size: 1.5rem;
        font-weight: 600;
        cursor: pointer;
      }

      .memory-card:disabled {
        cursor: not-allowed;
        opacity: 0.75;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MemoryCardComponent {
  readonly card = input.required<Carta>();
  readonly disabled = input(false);
  readonly selectCard = output<string>();

  onSelect(): void {
    if (this.disabled()) {
      return;
    }

    this.selectCard.emit(this.card().id);
  }

  getLabel(): string {
    const card = this.card();
    if (card.state === 'boca_abajo') {
      return '?';
    }

    return card.faceValue;
  }

  getAriaState(): string {
    const card = this.card();
    if (card.state === 'boca_abajo') {
      return 'Carta oculta';
    }
    if (card.state === 'emparejada') {
      return 'Carta emparejada';
    }
    return 'Carta descubierta';
  }
}
