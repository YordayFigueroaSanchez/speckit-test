import { TestBed } from '@angular/core/testing';
import { Carta } from '../models/game.models';
import { MemoryCardComponent } from './memory-card.component';

describe('MemoryCardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemoryCardComponent],
    }).compileComponents();
  });

  const createCard = (overrides: Partial<Carta> = {}): Carta => ({
    id: 'pair-1-a',
    pairId: 'pair-1',
    faceValue: '🍎',
    state: 'boca_abajo',
    isInteractable: true,
    ...overrides,
  });

  it('mantiene la carta cuadrada', () => {
    const fixture = TestBed.createComponent(MemoryCardComponent);
    fixture.componentRef.setInput('card', createCard());

    const host = fixture.nativeElement as HTMLElement;
    host.style.display = 'block';
    host.style.width = '160px';

    fixture.detectChanges();

    const cardButton = fixture.nativeElement.querySelector('button.memory-card') as HTMLButtonElement;
    expect(cardButton.clientWidth).toBe(cardButton.clientHeight);

    const styles = getComputedStyle(cardButton);
    expect(styles.getPropertyValue('aspect-ratio').replace(/\s/g, '')).toBe('1/1');
  });

  it('muestra imagen ocupando todo el espacio de la carta', () => {
    const fixture = TestBed.createComponent(MemoryCardComponent);
    fixture.componentRef.setInput(
      'card',
      createCard({
        state: 'boca_arriba',
        faceValue: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==',
      }),
    );

    const host = fixture.nativeElement as HTMLElement;
    host.style.display = 'block';
    host.style.width = '160px';

    fixture.detectChanges();

    const cardContent = fixture.nativeElement.querySelector('.card-content') as HTMLElement;
    const cardImage = fixture.nativeElement.querySelector('img.card-image') as HTMLImageElement;

    expect(cardImage).toBeTruthy();
    expect(cardImage.clientWidth).toBe(cardContent.clientWidth);
    expect(cardImage.clientHeight).toBe(cardContent.clientHeight);

    const imageStyles = getComputedStyle(cardImage);
    expect(imageStyles.getPropertyValue('object-fit')).toBe('cover');
  });

  it('muestra fallback centrado cuando no hay imagen válida', () => {
    const fixture = TestBed.createComponent(MemoryCardComponent);
    fixture.componentRef.setInput(
      'card',
      createCard({
        state: 'boca_arriba',
        faceValue: '🍓',
      }),
    );

    fixture.detectChanges();

    const fallbackLabel = fixture.nativeElement.querySelector('.card-label') as HTMLElement;
    const cardImage = fixture.nativeElement.querySelector('img.card-image') as HTMLImageElement | null;

    expect(fallbackLabel?.textContent).toContain('🍓');
    expect(cardImage).toBeNull();
  });
});
