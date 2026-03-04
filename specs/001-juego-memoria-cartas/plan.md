# Implementation Plan: Juego de Memoria con Cartas

**Branch**: `001-juego-memoria-cartas` | **Date**: 2026-03-03 | **Spec**: `specs/001-juego-memoria-cartas/spec.md`
**Input**: Feature specification from `/specs/001-juego-memoria-cartas/spec.md`

**Idioma obligatorio**: Este plan y todos los artefactos derivados MUST redactarse en español.

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implementar un juego de memoria con cartas donde el usuario voltea dos cartas por turno,
mantiene visibles las parejas correctas y vuelve a ocultar las incorrectas hasta descubrir
todo el tablero. El enfoque técnico será una implementación de estado local en Angular,
con componentes de UI simples y estilos utilitarios consistentes con Tailwind CSS.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript 5.5 + Angular 18  
**Primary Dependencies**: @angular/core, @angular/common, @angular/router, Tailwind CSS (utilidades de estilo)  
**Storage**: N/A (estado en memoria durante la sesión de juego)  
**Testing**: Jasmine + Karma (unitarias/componentes Angular)  
**Target Platform**: Navegadores modernos de escritorio y móvil
**Project Type**: web-app frontend (single project Angular)  
**Performance Goals**: transición de turno y actualización visual percibidas en < 100 ms en entorno local  
**Constraints**: UX minimalista; exactamente dos selecciones por turno; sin persistencia externa  
**Scale/Scope**: 1 juego por sesión, tablero inicial de 12 cartas (6 parejas), 1 pantalla principal

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] El documento está redactado en español (excepto términos técnicos necesarios).
- [x] La propuesta mantiene UX simple y minimalista, con complejidad justificada.
- [x] La solución de UI usa Angular + Tailwind CSS, sin stacks alternativos de interfaz.
- [x] Los criterios de validación son medibles y trazables a historias/requisitos.

**Re-evaluación post-diseño (Phase 1)**: PASS. Los artefactos `research.md`, `data-model.md`,
`contracts/` y `quickstart.md` mantienen trazabilidad a historias P1–P3 y no introducen
desviaciones constitucionales.

## Project Structure

### Documentation (this feature)

```text
specs/001-juego-memoria-cartas/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
src/
├── app/
│   ├── app.component.ts
│   ├── app.component.html
│   ├── app.component.css
│   ├── app.component.spec.ts
│   ├── app.routes.ts
│   ├── game/
│   │   ├── models/
│   │   ├── services/
│   │   └── components/
├── styles.css
└── main.ts

specs/
└── 001-juego-memoria-cartas/

.specify/
└── templates/
```

**Structure Decision**: Se selecciona estructura de proyecto único Angular ya existente
(`src/app`) con encapsulamiento por dominio en `src/app/game` para minimizar cambios y
mantener entrega incremental.

## Complexity Tracking

Sin violaciones constitucionales que requieran justificación.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | N/A | N/A |

## Estado de implementación por fases (2026-03-03)

- Setup (Phase 1): completada.
- Foundational (Phase 2): completada.
- US1 (P1): completada con flujo de dos selecciones por turno.
- US2 (P2): completada con reglas de acierto/error y re-ocultado.
- US3 (P3): completada con detección de finalización y bloqueo de jugadas posteriores.
- Polish (Phase 6): completada con pruebas unitarias/integración y validación de build.

### Evidencia técnica

- `npm run build` exitoso.
- `npx ng test --watch=false --browsers=ChromeHeadless` exitoso (11/11).

## Plan técnico del componente `memory-game-page` (2026-03-04)

### Objetivo

Adecuar el componente de página de juego para cumplir explícitamente la constitución del proyecto en dos puntos:

1. Uso de Angular Material en componentes de UI compleja.
2. Layout Mobile-first verificable.

### Estado actual (auditoría)

- **Angular Material**: **FAIL**.
  - No existen `@angular/material` ni `@angular/cdk` en `package.json`.
  - `memory-game-page` y `memory-card` usan elementos nativos y estilos custom.
- **Mobile-first**: **FAIL**.
  - El grid base es de 4 columnas y luego reduce con `@media (max-width: 640px)`, patrón desktop-first.

### Alcance de implementación (mínimo necesario)

- Mantener la lógica de juego actual (servicios/fachada/modelos) sin cambios funcionales.
- Introducir Angular Material solo donde agrega valor directo y cumple constitución:
  - Acción principal de reinicio con botón Material.
  - Contenedor de estado con componente Material de superficie.
  - Indicador de estado asíncrono de evaluación con `mat-spinner`.
- Reescribir layout a Mobile-first:
  - Base móvil por defecto.
  - Escalado progresivo a tablet/desktop con `min-width`.

### Diseño técnico propuesto

- **Componente afectado principal**: `src/app/game/components/memory-game-page.component.*`
- **Componente secundario**: `src/app/game/components/memory-card.component.*` (solo ajustes de integración visual/accesibilidad, sin cambiar reglas)
- **Dependencias nuevas**:
  - `@angular/material`
  - `@angular/cdk`
- **Módulos Material esperados en standalone**:
  - `MatButtonModule`
  - `MatCardModule`
  - `MatProgressSpinnerModule`

### Fases y tareas

#### Fase 1 — Infraestructura UI

- Agregar dependencias de Angular Material/CDK.
- Configurar imports Material en `MemoryGamePageComponent`.

#### Fase 2 — Refactor de plantilla

- Cambiar el botón de reinicio por `mat-stroked-button` o `mat-raised-button` (según contraste del tema).
- Encapsular bloque de estado en `mat-card`.
- Mostrar `mat-spinner` cuando `turn.phase === 'evaluando'`.

#### Fase 3 — Mobile-first layout

- Definir grid base móvil (2 columnas).
- Escalar con breakpoints ascendentes:
  - `min-width: 640px` → 3 columnas
  - `min-width: 1024px` → 4 columnas
- Mantener espaciado/tipografía minimalistas y sin añadir vistas extra.

#### Fase 4 — Verificación

- Ejecutar pruebas unitarias del componente y servicios afectados.
- Verificar visualmente en anchos representativos: 360px, 768px y 1280px.
- Confirmar que no se alteran reglas de negocio ni contratos funcionales existentes.

### Validación del Agente de Diseño (pre-implementación)

- Veredicto Angular Material: **FAIL** (se requiere incorporación mínima obligatoria).
- Veredicto Mobile-first: **FAIL** (se requiere invertir estrategia de breakpoints).
- Recomendación aprobada: aplicar cambios mínimos en `memory-game-page` y evitar sobre-ingeniería.

### Validación del Agente de Diseño (post-implementación)

- Veredicto Angular Material: **PASS**.
  - Integración aplicada en `memory-game-page` con `MatButtonModule`, `MatCardModule` y `MatProgressSpinnerModule`.
  - UI actualizada con `mat-stroked-button`, `mat-card` y `mat-spinner`.
- Veredicto Mobile-first: **PASS**.
  - Grid base móvil de 2 columnas.
  - Escalado por breakpoints ascendentes `min-width: 640px` (3 columnas) y `min-width: 1024px` (4 columnas).
- Estado de aprobación de diseño: **Aprobado para cierre de implementación**.

### Evidencia de validación post-implementación

- Build: `npm run build` ✅ exitoso.
- Prueba específica del componente: `npx ng test --watch=false --browsers=ChromeHeadless --include=src/app/game/components/memory-game-page.component.spec.ts` ✅ 3/3.
- Validación visual documentada en `quickstart.md` para 360px, 768px y 1280px.

### Criterios de aceptación del plan

- Se usan componentes Angular Material en las zonas complejas definidas (estado/acciones/feedback async).
- El layout parte de móvil y escala por `min-width`.
- La experiencia se mantiene minimalista (sin nuevas pantallas, modales ni flujos adicionales).
- El comportamiento funcional del juego permanece intacto frente a las historias P1–P3.

### Riesgos y mitigación

- **Riesgo**: deriva visual por mezcla de estilos custom y Material.
  - **Mitigación**: limitar Material a contenedores/acciones clave y mantener estilos locales acotados.
- **Riesgo**: regresión de interacción durante estado `evaluando`.
  - **Mitigación**: conservar `canInteract` y cubrir con pruebas de selección bloqueada.

### Definition of Done

- Dependencias Material/CDK instaladas y usadas en UI objetivo.
- Grid responsive validado en móvil/tablet/desktop con enfoque Mobile-first.
- Suite de pruebas relevante en verde.
- Constitution Check del plan actualizado con cumplimiento explícito de Angular Material y Mobile-first.
