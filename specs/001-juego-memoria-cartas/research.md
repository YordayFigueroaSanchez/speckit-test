# Research: Juego de Memoria con Cartas

## Decisión 1: Gestión de estado del juego en memoria con servicio local
- Decision: Usar un servicio de dominio (`GameStateService`) con estado en memoria para cartas, turno y finalización.
- Rationale: El alcance no requiere persistencia ni multijugador; reduce complejidad y facilita pruebas unitarias.
- Alternatives considered:
  - Estado en componente raíz: descartado por baja escalabilidad y menor reutilización.
  - Persistencia en `localStorage`: descartado por no ser requisito funcional actual.

## Decisión 2: Modelo explícito de estados de carta y turno
- Decision: Definir estados de carta (`boca_abajo`, `boca_arriba`, `emparejada`) y turno (`esperando_primera`, `esperando_segunda`, `evaluando`).
- Rationale: Evita ambigüedad de reglas y simplifica validación de edge cases (doble toque, tercera selección).
- Alternatives considered:
  - Solo banderas booleanas sueltas: descartado por mayor riesgo de inconsistencias.
  - Máquina de estados externa: descartado por complejidad innecesaria para MVP.

## Decisión 3: UX minimalista con feedback de turno breve
- Decision: Mantener interfaz de una sola pantalla, grid de cartas, contador básico de movimientos y estado de fin de partida.
- Rationale: Cumple constitución (claridad + minimalismo) y conserva foco en mecánica principal.
- Alternatives considered:
  - Animaciones complejas y efectos extendidos: descartado por no aportar valor al MVP.
  - Múltiples pantallas (inicio, resultados, ranking): descartado por ampliar alcance.

## Decisión 4: Validación temporal para parejas incorrectas
- Decision: Usar una ventana corta de visualización antes de re-ocultar cartas no emparejadas.
- Rationale: Permite al jugador procesar la jugada sin romper ritmo de interacción.
- Alternatives considered:
  - Re-ocultar instantáneo: descartado por mala experiencia de aprendizaje.
  - Re-ocultar manual por tercer toque: descartado por introducir ambigüedad en turnos.

## Decisión 5: Estrategia de pruebas centrada en reglas
- Decision: Priorizar pruebas de lógica de dominio (emparejamiento, bloqueo de turno, fin de juego) y pruebas de componente para interacción básica.
- Rationale: Asegura cobertura de reglas críticas con bajo costo de mantenimiento.
- Alternatives considered:
  - Solo pruebas E2E: descartado por costo alto para alcance MVP.
  - Solo pruebas visuales: descartado por no validar reglas de negocio.
