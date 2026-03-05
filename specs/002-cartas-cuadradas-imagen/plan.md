# Implementation Plan: Cartas Cuadradas con Imagen Completa

**Branch**: `002-cartas-cuadradas-imagen` | **Date**: 2026-03-05 | **Spec**: `specs/002-cartas-cuadradas-imagen/spec.md`
**Input**: Feature specification from `/specs/002-cartas-cuadradas-imagen/spec.md`

**Idioma obligatorio**: Este plan y todos los artefactos derivados MUST redactarse en español.

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Se implementará una mejora visual del juego de memoria para garantizar que todas las cartas
mantengan proporción cuadrada y que, cuando exista imagen de carta descubierta, esta ocupe
completamente el área interna del componente. La aproximación técnica se centra en ajustes de
layout del componente de carta (sin cambiar reglas de juego) y validación mediante pruebas
unitarias de renderizado/estilo y comportamiento de fallback.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript 5.x (Angular 20)  
**Primary Dependencies**: Angular standalone components, RxJS, Jasmine/Karma  
**Storage**: N/A (cambio visual sin persistencia nueva)  
**Testing**: Angular TestBed + Jasmine/Karma (`npm test`)  
**Target Platform**: Web responsive moderna (desktop y móvil)
**Project Type**: Aplicación web frontend (Angular)  
**Performance Goals**: Mantener experiencia fluida de juego (interacción visual sin degradación perceptible)  
**Constraints**: Cambios mínimos, sin alterar lógica de turnos ni contratos funcionales de juego  
**Scale/Scope**: 1 componente principal de carta + pruebas unitarias y contrato de UI asociados

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] El documento está redactado en español (excepto términos técnicos necesarios).
- [x] La propuesta mantiene UX simple y minimalista, con complejidad justificada.
- [x] La solución de UI usa Angular + Tailwind CSS, sin stacks alternativos de interfaz.
- [x] Los criterios de validación son medibles y trazables a historias/requisitos.

## Project Structure

### Documentation (this feature)

```text
specs/002-cartas-cuadradas-imagen/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
```text
src/
└── app/
  └── game/
    ├── components/
    │   ├── memory-card.component.ts
    │   ├── memory-card.component.html
    │   ├── memory-card.component.spec.ts
    │   ├── memory-game-page.component.ts
    │   └── memory-game-page.component.css
    ├── models/
    │   ├── game.models.ts
    │   └── ui-memory-game.contract.ts
    └── services/
      ├── game-state.service.ts
      └── game-rules.service.ts

specs/002-cartas-cuadradas-imagen/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── contracts/
  └── ui-memory-card-layout-contract.md
```

**Structure Decision**: Se mantiene estructura actual de aplicación web Angular y se limita
el alcance a `src/app/game/components/` para layout de carta, más artefactos de especificación
en `specs/002-cartas-cuadradas-imagen/`.

## Complexity Tracking

> No aplica: no se detectan violaciones constitucionales.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | N/A | N/A |

## Constitution Check (Post-Design Re-check)

- [x] La documentación de diseño (`research.md`, `data-model.md`, `quickstart.md`, `contracts/`) está en español.
- [x] El diseño mantiene UX minimalista: solo reglas visuales de forma/cobertura y fallback.
- [x] El alcance de implementación continúa en Angular + Tailwind CSS, sin frameworks alternativos.
- [x] Los artefactos preservan trazabilidad con FR-001..FR-007 y SC-001..SC-004.

## Trazabilidad Requisitos → Tareas

| Requisito | Tareas asociadas |
|-----------|------------------|
| FR-001, FR-002 | T010, T011, T013 |
| FR-003, FR-004 | T015, T016, T017, T018 |
| FR-005 | T017 |
| FR-006 | T020, T021, T022, T023 |
| FR-007 | T001, T024, T025 |
| SC-001 | T014 |
| SC-002, SC-003 | T019 |
| SC-004 | T026 |
