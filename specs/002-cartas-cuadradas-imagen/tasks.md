# Tasks: Cartas Cuadradas con Imagen Completa

**Input**: Documentos de diseño desde `/specs/002-cartas-cuadradas-imagen/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Idioma obligatorio**: Todas las tareas, notas y descripciones MUST redactarse en español.

**Tests**: No se incluyen tareas de pruebas automatizadas nuevas porque no fueron solicitadas explícitamente en la especificación.

**Organization**: Tareas agrupadas por historia de usuario para permitir implementación y validación independiente por incremento.

## Phase 1: Setup (Inicialización)

**Purpose**: Preparar estructura y alcance de implementación para cambios visuales.

- [x] T001 Confirmar alcance visual y reglas de UX en specs/002-cartas-cuadradas-imagen/plan.md
- [x] T002 Alinear criterios de cobertura de imagen y fallback en specs/002-cartas-cuadradas-imagen/contracts/ui-memory-card-layout-contract.md
- [x] T003 [P] Revisar entidades visuales y validaciones de renderizado en specs/002-cartas-cuadradas-imagen/data-model.md
- [x] T004 [P] Preparar escenario de validación manual en specs/002-cartas-cuadradas-imagen/quickstart.md

---

## Phase 2: Foundational (Bloqueantes)

**Purpose**: Establecer base técnica común antes de implementar historias de usuario.

**⚠️ CRITICAL**: Ninguna historia de usuario inicia hasta completar esta fase.

- [x] T005 Definir utilitario de detección de recurso de imagen en src/app/game/components/memory-card.component.ts
- [x] T006 Implementar método de resolución de contenido frontal (imagen o fallback) en src/app/game/components/memory-card.component.ts
- [x] T007 [P] Preparar contenedor de contenido completo para carta en src/app/game/components/memory-card.component.html
- [x] T008 [P] Establecer estilos base del contenedor de carta para recorte y cobertura en src/app/game/components/memory-card.component.ts
- [x] T009 Confirmar que el contrato de input/output no altera reglas de juego en src/app/game/models/ui-memory-game.contract.ts

**Checkpoint**: Base de renderizado de carta lista para implementar historias por prioridad.

---

## Phase 3: User Story 1 - Carta siempre cuadrada (Priority: P1) 🎯 MVP

**Goal**: Garantizar que todas las cartas se mantengan cuadradas en los breakpoints soportados.

**Independent Test**: Abrir tablero en distintos tamaños de pantalla y validar proporción 1:1 en todas las cartas.

- [x] T010 [US1] Aplicar proporción 1:1 en contenedor principal de carta en src/app/game/components/memory-card.component.ts
- [x] T011 [US1] Asegurar que el contenido interno herede ancho y alto completos en src/app/game/components/memory-card.component.ts
- [x] T012 [P] [US1] Ajustar estructura HTML para mantener layout cuadrado consistente en src/app/game/components/memory-card.component.html
- [x] T013 [US1] Verificar que el grid del tablero no rompa la forma cuadrada en src/app/game/components/memory-game-page.component.css
- [x] T014 [US1] Registrar validación de criterio SC-001 en specs/002-cartas-cuadradas-imagen/quickstart.md

**Checkpoint**: US1 funcional y validable de forma independiente.

---

## Phase 4: User Story 2 - Imagen ocupa toda la carta (Priority: P2)

**Goal**: Mostrar imagen frontal cubriendo el 100% del área de carta cuando haya recurso válido.

**Independent Test**: Mostrar carta visible con imagen de proporciones distintas y confirmar cobertura completa sin espacios vacíos.

- [x] T015 [US2] Renderizar elemento de imagen condicional para cartas visibles en src/app/game/components/memory-card.component.html
- [x] T016 [US2] Configurar estilos de imagen con cobertura total (`width/height 100%`, `object-fit: cover`) en src/app/game/components/memory-card.component.ts
- [x] T017 [P] [US2] Aplicar recorte de desbordes para preservar bordes de carta en src/app/game/components/memory-card.component.ts
- [x] T018 [US2] Confirmar preservación de forma cuadrada con imágenes no 1:1 en src/app/game/components/memory-card.component.ts
- [x] T019 [US2] Registrar validación de criterios SC-002 y SC-003 en specs/002-cartas-cuadradas-imagen/quickstart.md

**Checkpoint**: US2 funcional y validable de forma independiente.

---

## Phase 5: User Story 3 - Fallback visual claro sin imagen (Priority: P3)

**Goal**: Mantener contenido alternativo legible y centrado cuando no exista imagen válida.

**Independent Test**: Forzar carta visible sin imagen válida y validar fallback centrado dentro del cuadrado.

- [x] T020 [US3] Implementar condición de fallback cuando no exista imagen válida en src/app/game/components/memory-card.component.ts
- [x] T021 [US3] Renderizar fallback textual/emoji centrado en src/app/game/components/memory-card.component.html
- [x] T022 [P] [US3] Definir estilos de fallback para legibilidad y centrado en src/app/game/components/memory-card.component.ts
- [x] T023 [US3] Registrar validación de fallback del criterio FR-006 en specs/002-cartas-cuadradas-imagen/quickstart.md

**Checkpoint**: US3 funcional y validable de forma independiente.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cierre de calidad transversal, trazabilidad y consistencia final.

- [x] T024 [P] Actualizar trazabilidad FR-001..FR-007 y SC-001..SC-004 en specs/002-cartas-cuadradas-imagen/plan.md
- [x] T025 [P] Revisar consistencia final del contrato de layout en specs/002-cartas-cuadradas-imagen/contracts/ui-memory-card-layout-contract.md
- [x] T026 Ejecutar checklist final de validación manual en specs/002-cartas-cuadradas-imagen/quickstart.md
- [x] T027 Consolidar notas de decisiones finales en specs/002-cartas-cuadradas-imagen/research.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Sin dependencias.
- **Foundational (Phase 2)**: Depende de Setup; bloquea historias.
- **User Stories (Phase 3+)**: Todas dependen de Foundational completo.
- **Polish (Phase 6)**: Depende de historias implementadas.

### User Story Dependencies

- **US1 (P1)**: Inicia al terminar Foundational; define el MVP visual.
- **US2 (P2)**: Inicia al terminar US1 para extender visual frontal con imagen completa.
- **US3 (P3)**: Inicia al terminar US2 para cerrar casos sin imagen.

### Dependency Graph

- **US1**: T010 → T011 → T013 → T014 (T012 paralelo con T011)
- **US2**: T015 → T016 → T018 → T019 (T017 paralelo con T016)
- **US3**: T020 → T021 → T023 (T022 paralelo con T021)

---

## Parallel Execution Examples

### US1

- Ejecutar en paralelo T011 y T012 (estilos base y estructura HTML).

### US2

- Ejecutar en paralelo T016 y T017 (estilo de imagen y recorte del contenedor).

### US3

- Ejecutar en paralelo T021 y T022 (render fallback y estilo de legibilidad).

---

## Implementation Strategy

### MVP First (US1)

1. Completar Phase 1 (Setup).
2. Completar Phase 2 (Foundational).
3. Completar Phase 3 (US1).
4. Validar de forma independiente el criterio de cartas cuadradas.

### Incremental Delivery

1. Entregar MVP visual con US1.
2. Añadir cobertura total de imagen con US2 y validar.
3. Añadir fallback robusto con US3 y validar.
4. Ejecutar cierre transversal en Phase 6.

### Parallel Team Strategy

1. Un desarrollador cierra Phase 1 y 2.
2. Luego:
   - Desarrollador A: US1
   - Desarrollador B: US2 (después de US1)
   - Desarrollador C: US3 (después de US2)
3. Integrar y cerrar con Phase 6.

---

## Notes

- Todas las tareas siguen el formato de checklist requerido con ID secuencial.
- Las tareas `[P]` fueron marcadas solo cuando pueden ejecutarse en paralelo sin bloqueo directo.
- Se prioriza entrega incremental y validación independiente por historia de usuario.
