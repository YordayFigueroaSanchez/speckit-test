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
        aspect-ratio: 1 / 1;
        min-height: 72px;
        padding: 0;
        overflow: hidden;
        display: block;
        border-radius: 0.75rem;
        border: 1px solid #d1d5db;
        background: #ffffff;
        cursor: pointer;
      }

      .card-content {
        width: 100%;
        height: 100%;
        display: grid;
        place-items: center;
      }

      .card-label {
        font-size: 1.5rem;
        font-weight: 600;
      }

      .card-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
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

  getImageSrc(): string | null {
    const card = this.card();
    if (card.state === 'boca_abajo') {
      return null;
    }

    if (this.isImageValue(card.faceValue)) {
      return card.faceValue;
    }

    return null;
  }

  private isImageValue(faceValue: string): boolean {
    return /^(https?:\/\/|data:image\/|\/|\.\/|\.\.\/)/.test(faceValue);
  }
}
