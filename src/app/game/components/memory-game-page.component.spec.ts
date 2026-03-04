import { TestBed } from '@angular/core/testing';
import { MemoryGamePageComponent } from './memory-game-page.component';

describe('MemoryGamePageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemoryGamePageComponent],
    }).compileComponents();
  });

  it('crea el componente', () => {
    const fixture = TestBed.createComponent(MemoryGamePageComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('renderiza título y tablero inicial', () => {
    const fixture = TestBed.createComponent(MemoryGamePageComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Juego de Memoria');
    expect(compiled.querySelectorAll('app-memory-card').length).toBeGreaterThan(0);
  });

  it('cambia mensaje al seleccionar primera carta', () => {
    const fixture = TestBed.createComponent(MemoryGamePageComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const firstCard = component.cards()[0];
    component.onSelectCard(firstCard.id);
    fixture.detectChanges();

    expect(component.turnMessage()).toContain('segunda carta');
  });
});
