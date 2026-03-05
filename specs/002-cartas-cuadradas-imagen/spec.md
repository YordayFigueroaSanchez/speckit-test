# Feature Specification: Cartas Cuadradas con Imagen Completa

**Feature Branch**: `002-cartas-cuadradas-imagen`  
**Created**: 2026-03-05  
**Status**: Draft  
**Input**: User description: "cartas cuadradas y que la imagen ocupe todo el espacio de la carta"

**Idioma obligatorio**: Esta especificación MUST redactarse en español.

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - Carta siempre cuadrada (Priority: P1)

Como jugador, quiero que todas las cartas del tablero se muestren con formato cuadrado para
tener una visual consistente y clara durante la partida.

**Why this priority**: Es la base visual del tablero; si falla, la experiencia se percibe desordenada.

**Independent Test**: Puede validarse cargando una partida y comprobando que cada carta mantiene
alto igual al ancho en todos los tamaños de pantalla soportados.

**Acceptance Scenarios**:

1. **Given** un tablero visible con cartas renderizadas, **When** el usuario observa cualquier carta,
   **Then** la carta presenta proporción 1:1 (alto igual al ancho).
2. **Given** un cambio de tamaño del área visible, **When** el tablero se adapta,
   **Then** cada carta conserva proporción cuadrada sin deformación.

---

### User Story 2 - Imagen ocupa toda la carta (Priority: P2)

Como jugador, quiero que la imagen de una carta visible ocupe toda el área de la carta para
aprovechar el espacio y mejorar la legibilidad visual.

**Why this priority**: Refuerza la calidad visual y evita áreas vacías que distraen en el juego.

**Independent Test**: Puede probarse mostrando cartas con imagen y verificando que la imagen cubre
completamente el contenedor de la carta.

**Acceptance Scenarios**:

1. **Given** una carta en estado visible con recurso gráfico asignado, **When** la carta se renderiza,
   **Then** la imagen cubre el 100% del área de la carta.
2. **Given** una imagen con proporción diferente a 1:1, **When** se muestra dentro de la carta,
   **Then** la carta mantiene su forma cuadrada y la imagen se adapta sin dejar bordes vacíos.

---

### User Story 3 - Fallback visual claro sin imagen (Priority: P3)

Como jugador, quiero que si una carta no tiene imagen disponible se mantenga un contenido visible
y centrado, para no perder información durante la partida.

**Why this priority**: Evita fallos de presentación y mantiene la jugabilidad en casos incompletos.

**Independent Test**: Puede verificarse forzando cartas sin imagen y comprobando que muestran
contenido alternativo de forma legible dentro del cuadrado.

**Acceptance Scenarios**:

1. **Given** una carta visible sin recurso gráfico válido, **When** se renderiza,
   **Then** se muestra un contenido alternativo centrado dentro del área cuadrada.

---

### Edge Cases

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right edge cases.
-->

- La imagen de la carta tiene dimensiones muy pequeñas: debe mantenerse cobertura total del área
  sin romper la proporción cuadrada de la carta.
- La imagen de la carta tiene proporción extrema (muy ancha o muy alta): la carta debe seguir
  cuadrada y sin espacios vacíos en el contenedor.
- Una carta visible no tiene imagen disponible: el sistema debe mostrar un contenido alternativo
  legible y centrado.
- El tablero se visualiza en diferentes anchos de pantalla: todas las cartas deben conservar
  consistencia visual de forma.

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: El sistema MUST renderizar cada carta del tablero con proporción cuadrada (1:1).
- **FR-002**: El sistema MUST mantener la forma cuadrada de cada carta al cambiar el tamaño del área visible.
- **FR-003**: El sistema MUST mostrar la imagen de la carta ocupando el 100% del área interna de la carta cuando exista un recurso gráfico válido.
- **FR-004**: El sistema MUST evitar espacios vacíos dentro de la carta cuando se renderiza una imagen.
- **FR-005**: El sistema MUST conservar bordes y estado visual de carta sin distorsionar su forma cuadrada.
- **FR-006**: El sistema MUST mostrar contenido alternativo centrado cuando una carta visible no disponga de imagen válida.
- **FR-007**: La propuesta de UX MUST mantener simplicidad y minimalismo, sin agregar interacciones nuevas fuera del alcance visual.

### Constitution Alignment *(mandatory)*

- Confirmar que la redacción completa está en español.
- Confirmar que las decisiones de UX priorizan claridad y minimalismo.
- Confirmar que cualquier trabajo de interfaz se implementará con Angular + Tailwind CSS.
- No se identifican desviaciones constitucionales para este alcance.

### Key Entities *(include if feature involves data)*

- **Carta visual**: Unidad del tablero con contenedor cuadrado, estado visual y contenido principal
  (imagen o fallback).
- **Recurso gráfico de carta**: Contenido visual asociado a una carta descubierta, con variaciones
  de tamaño y proporción de origen.
- **Contenedor de tablero**: Superficie donde se distribuyen cartas y que condiciona el tamaño final
  de cada carta según el espacio disponible.

### Assumptions

- La mejora es exclusivamente visual y no modifica reglas de juego existentes.
- Las cartas pueden contener imagen o contenido alternativo cuando no haya imagen.
- Los criterios de responsividad se aplican a los tamaños de pantalla ya soportados por el producto.

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: En validación visual, el 100% de cartas renderizadas mantiene proporción 1:1.
- **SC-002**: En pruebas con cartas visibles con imagen, el 100% de imágenes ocupa toda el área de su carta sin espacios vacíos.
- **SC-003**: En pruebas con recursos gráficos de diferentes proporciones, el 100% de cartas conserva forma cuadrada y continuidad visual.
- **SC-004**: En pruebas de aceptación, al menos 95% de usuarios reporta que las cartas se perciben uniformes y claras en el tablero.
