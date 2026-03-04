# Feature Specification: Juego de Memoria con Cartas

**Feature Branch**: `001-juego-memoria-cartas`  
**Created**: 2026-03-03  
**Status**: Draft  
**Input**: User description: "Juego de memoria, usando cartas volteadas, al tocar una carta se da vuelta y tiene la posibilidad de voltear otra carta para encontrar la pareja, de encontrar la pareja se quedan ambas descubiertas en caso contrario se voltean otra vez. Asi hasta tener todas las cartas descubiertas para terminar el juego."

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

### User Story 1 - Voltear cartas y encontrar parejas (Priority: P1)

Como jugador, quiero tocar una carta para voltearla y luego tocar una segunda carta para intentar
encontrar su pareja, de modo que pueda avanzar en el juego descubriendo combinaciones correctas.

**Why this priority**: Es la mecánica central del juego; sin este flujo no existe experiencia jugable.

**Independent Test**: Puede probarse iniciando una partida y verificando que el jugador puede
voltear exactamente dos cartas por turno y que el sistema evalúa si son pareja.

**Acceptance Scenarios**:

1. **Given** una partida activa con cartas boca abajo, **When** el jugador toca una carta,
   **Then** la carta seleccionada se muestra boca arriba.
2. **Given** una primera carta ya volteada, **When** el jugador toca una segunda carta,
   **Then** ambas cartas quedan visibles temporalmente para validar si forman pareja.

---

### User Story 2 - Resolver aciertos y errores por turno (Priority: P2)

Como jugador, quiero que las parejas correctas queden descubiertas y las incorrectas se vuelvan
a ocultar, para poder continuar hasta completar el tablero.

**Why this priority**: Define la retroalimentación principal de cada turno y mantiene reglas claras.

**Independent Test**: Puede probarse forzando un turno con pareja y otro sin pareja, verificando
el comportamiento esperado para ambos casos.

**Acceptance Scenarios**:

1. **Given** dos cartas volteadas que son iguales, **When** el sistema valida la jugada,
   **Then** ambas cartas permanecen descubiertas y no vuelven a ocultarse.
2. **Given** dos cartas volteadas que no son iguales, **When** el sistema valida la jugada,
   **Then** ambas cartas vuelven a estado boca abajo después de un intervalo corto de visualización.

---

### User Story 3 - Finalizar partida al descubrir todo el tablero (Priority: P3)

Como jugador, quiero que el juego termine cuando todas las cartas estén descubiertas,
para saber que completé la partida.

**Why this priority**: Cierra el ciclo de juego y entrega un resultado claro al usuario.

**Independent Test**: Puede probarse completando todas las parejas y verificando el estado final
de partida terminada.

**Acceptance Scenarios**:

1. **Given** que solo queda una pareja por descubrir, **When** el jugador encuentra esa última pareja,
   **Then** el sistema marca la partida como completada y muestra mensaje de fin de juego.

---

### Edge Cases

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right edge cases.
-->

- El jugador toca dos veces la misma carta en el mismo turno: la segunda pulsación no debe contarse
  como segunda selección válida.
- El jugador intenta tocar una tercera carta mientras el sistema está evaluando una pareja: la acción
  debe ignorarse hasta concluir la validación del turno.
- Se intenta iniciar una partida con cantidad impar de cartas: el sistema debe impedirlo con un mensaje
  claro de configuración inválida.
- Una carta ya emparejada vuelve a recibir toque: no debe cambiar de estado.

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: El sistema MUST iniciar cada partida con todas las cartas boca abajo.
- **FR-002**: El sistema MUST permitir seleccionar una carta por toque para voltearla boca arriba.
- **FR-003**: El sistema MUST permitir una segunda selección de carta para completar el turno.
- **FR-004**: El sistema MUST evaluar si las dos cartas seleccionadas forman una pareja.
- **FR-005**: Si la pareja es correcta, el sistema MUST mantener ambas cartas descubiertas.
- **FR-006**: Si la pareja es incorrecta, el sistema MUST volver ambas cartas a estado boca abajo
  tras un intervalo breve.
- **FR-007**: El sistema MUST bloquear selecciones adicionales mientras se evalúa un turno.
- **FR-008**: El sistema MUST ignorar la selección de cartas ya emparejadas.
- **FR-009**: El sistema MUST declarar la partida finalizada cuando todas las cartas estén descubiertas.
- **FR-010**: La interfaz MUST seguir un diseño simple y minimalista, con foco en claridad de estado
  (boca abajo, boca arriba, emparejada).

### Constitution Alignment *(mandatory)*

- Esta especificación está redactada en español.
- El alcance de UX mantiene una interacción mínima por turno (dos toques y resultado claro).
- El feature se implementará en el stack de interfaz oficial definido por la constitución del proyecto.
- No se identifican desviaciones constitucionales para este alcance.

### Key Entities *(include if feature involves data)*

- **Carta**: representa una unidad del tablero con identificador único, identificador de pareja
  y estado visual (`boca_abajo`, `boca_arriba`, `emparejada`).
- **Tablero**: colección de cartas activas en una partida, con cantidad total y cantidad de cartas
  ya emparejadas.
- **Partida**: estado global de juego (en curso/finalizada), referencia al tablero y control de
  turno actual (primera y segunda selección).

### Assumptions

- El juego usa pares completos de cartas (número total par).
- Solo participa un jugador por partida.
- El objetivo funcional no incluye niveles, cronómetro competitivo ni ranking.

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: El 100% de las cartas inicia boca abajo al comenzar una partida.
- **SC-002**: En el 100% de turnos válidos, el sistema permite exactamente dos selecciones antes de evaluar resultado.
- **SC-003**: En pruebas funcionales, el 100% de parejas correctas permanece descubierta y el 100%
  de parejas incorrectas vuelve a ocultarse.
- **SC-004**: Al descubrir todas las parejas, el juego muestra estado de finalización en menos de 1 segundo.
