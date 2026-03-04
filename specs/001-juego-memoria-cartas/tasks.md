# Tasks: Juego de Memoria con Cartas

**Input**: Documentos de diseño desde `/specs/001-juego-memoria-cartas/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Idioma obligatorio**: Todas las tareas, notas y descripciones MUST redactarse en español.

## Phase 1: Setup (Inicialización)

**Purpose**: Preparar estructura mínima del dominio y cableado de rutas/base UI.

- [x] T001 Crear estructura base del dominio en src/app/game/models, src/app/game/services y src/app/game/components
- [x] T002 Crear rutas del juego en src/app/app.routes.ts para cargar el componente principal de memoria
- [x] T003 [P] Crear tipos base de dominio (CartaState, TurnoPhase, PartidaStatus) en src/app/game/models/game.types.ts
- [x] T004 [P] Crear interfaz de contrato UI (startGame, selectCard, eventos) en src/app/game/models/ui-memory-game.contract.ts

---

## Phase 2: Foundational (Bloqueantes)

**Purpose**: Implementar la base de estado y reglas compartidas para todas las historias.

**⚠️ CRITICAL**: No iniciar historias de usuario hasta completar esta fase.

- [x] T005 Implementar entidades de dominio Carta, Turno y Partida en src/app/game/models/game.models.ts
- [x] T006 [P] Implementar utilidades de construcción y mezcla de tablero en src/app/game/services/board.factory.ts
- [x] T007 Implementar servicio de estado GameStateService con señales de estado en src/app/game/services/game-state.service.ts
- [x] T008 Implementar reglas de selección y bloqueo de turno (máximo dos cartas, TURN_LOCKED) en src/app/game/services/game-rules.service.ts
- [x] T009 Integrar GameStateService + GameRulesService en fachada de dominio en src/app/game/services/game.facade.ts
- [x] T010 Crear componente contenedor MemoryGamePage para orquestar estado y comandos en src/app/game/components/memory-game-page.component.ts
- [x] T011 Definir layout minimalista (grid, estado de partida, contador de movimientos) en src/app/game/components/memory-game-page.component.html
- [x] T012 Definir estilos base con Tailwind utilitario y estados visuales mínimos en src/app/game/components/memory-game-page.component.css

**Checkpoint**: Base lista para construir historias en incrementos independientes.

---

## Phase 3: User Story 1 - Voltear cartas y encontrar parejas (Priority: P1) 🎯 MVP

**Goal**: Permitir iniciar partida y seleccionar dos cartas por turno para evaluar pareja.

**Independent Test**: Iniciar partida, tocar una carta, tocar segunda carta distinta y comprobar transición del turno a evaluación.

- [x] T013 [US1] Implementar comando startGame(totalPairs) y reseteo de estado en src/app/game/services/game-state.service.ts
- [x] T014 [US1] Implementar comando selectCard(cardId) para primera y segunda selección válida en src/app/game/services/game-rules.service.ts
- [x] T015 [P] [US1] Crear componente presentacional de carta memory-card con input/output en src/app/game/components/memory-card.component.ts
- [x] T016 [P] [US1] Implementar plantilla de carta (boca_abajo/boca_arriba) en src/app/game/components/memory-card.component.html
- [x] T017 [US1] Conectar memory-card al contenedor y despachar selectCard(cardId) en src/app/game/components/memory-game-page.component.html
- [x] T018 [US1] Mostrar estado de turno y validación de segunda selección en src/app/game/components/memory-game-page.component.ts

**Checkpoint**: El flujo básico de dos selecciones por turno funciona y es demostrable.

---

## Phase 4: User Story 2 - Resolver aciertos y errores por turno (Priority: P2)

**Goal**: Mantener parejas correctas visibles y re-ocultar parejas incorrectas tras intervalo breve.

**Independent Test**: Forzar un acierto y un fallo; validar permanencia en acierto y re-ocultado en fallo.

- [x] T019 [US2] Implementar evaluación de pareja por pairId y transición a estado emparejada en src/app/game/services/game-rules.service.ts
- [x] T020 [US2] Implementar temporización de re-ocultado para pares incorrectos en src/app/game/services/game-rules.service.ts
- [x] T021 [US2] Incrementar contador de movimientos solo con segunda selección válida en src/app/game/services/game-state.service.ts
- [x] T022 [US2] Bloquear interacción durante fase evaluando y ignorar carta ya emparejada en src/app/game/components/memory-game-page.component.ts
- [x] T023 [P] [US2] Reflejar estados emparejada/no interactuable con clases visuales simples en src/app/game/components/memory-card.component.html

**Checkpoint**: Reglas de acierto/error quedan completas y consistentes con el contrato.

---

## Phase 5: User Story 3 - Finalizar partida al descubrir todo el tablero (Priority: P3)

**Goal**: Detectar fin de juego al completar todas las parejas y bloquear jugadas posteriores.

**Independent Test**: Completar tablero y verificar estado finalizado más bloqueo de acciones.

- [x] T024 [US3] Implementar detección matchedPairs === totalPairs y estado finalizada en src/app/game/services/game-state.service.ts
- [x] T025 [US3] Emitir resultado onGameFinished(summary) desde la fachada de dominio en src/app/game/services/game.facade.ts
- [x] T026 [US3] Mostrar mensaje de fin de juego y resumen de movimientos en src/app/game/components/memory-game-page.component.html
- [x] T027 [US3] Bloquear selectCard cuando la partida está finalizada en src/app/game/services/game-rules.service.ts

**Checkpoint**: El juego termina correctamente y evita jugadas efectivas posteriores.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Endurecer calidad y cerrar trazabilidad transversal.

- [x] T028 [P] Añadir pruebas unitarias de reglas de dominio (selección, bloqueo, acierto/error) en src/app/game/services/game-rules.service.spec.ts
- [x] T029 [P] Añadir pruebas unitarias de estado y finalización en src/app/game/services/game-state.service.spec.ts
- [x] T030 Añadir prueba de integración de componente principal para flujo P1→P3 en src/app/game/components/memory-game-page.component.spec.ts
- [x] T031 Validar escenarios de quickstart y documentar resultado de ejecución en specs/001-juego-memoria-cartas/quickstart.md
- [x] T032 Registrar actualización de alcance MVP y orden de entrega en specs/001-juego-memoria-cartas/plan.md
- [x] T033 Integrar Angular Material en la UI del juego (MatButton, MatCard, MatProgressSpinner) en src/app/game/components/memory-game-page.component.ts
- [x] T034 Implementar plantilla con componentes Material y estado de evaluación visible en src/app/game/components/memory-game-page.component.html
- [x] T035 Aplicar layout Mobile-first con breakpoints ascendentes y grid responsive en src/app/game/components/memory-game-page.component.css
- [x] T036 Configurar tema y animaciones de Angular Material en src/styles.css y src/app/app.config.ts

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1) inicia inmediatamente.
- Foundational (Phase 2) depende de Setup y bloquea todas las historias.
- User Stories (Phase 3–5) dependen de Foundational.
- Polish (Phase 6) depende de historias completadas.

### User Story Completion Order

- US1 (P1) → habilita MVP jugable.
- US2 (P2) → completa reglas de resolución del turno.
- US3 (P3) → cierra el ciclo de partida y finalización.

### Dependency Graph

- US1: depende de T005–T012.
- US2: depende de US1 (T013–T018) y T005–T012.
- US3: depende de US2 (T019–T023) y T005–T012.

---

## Parallel Execution Examples

### US1

- Ejecutar en paralelo T015 y T016 (mismo componente, archivos distintos).
- Ejecutar en paralelo T003 y T004 durante Setup.

### US2

- Ejecutar en paralelo T023 mientras T019–T022 cierran reglas de dominio.

### US3

- Ejecutar en paralelo T025 y T026 (servicio/fachada vs UI de resumen).

---

## Implementation Strategy

### MVP First

1. Completar Phase 1 y Phase 2.
2. Implementar Phase 3 (US1).
3. Validar prueba independiente de US1.
4. Entregar MVP jugable.

### Incremental Delivery

1. Añadir US2 y validar aciertos/errores.
2. Añadir US3 y validar finalización.
3. Cerrar con pruebas y quickstart en Phase 6.
