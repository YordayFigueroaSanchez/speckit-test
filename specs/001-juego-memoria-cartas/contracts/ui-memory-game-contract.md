# Contrato de Interfaz: Juego de Memoria con Cartas

## Objetivo
Definir el contrato funcional entre la capa de interacción de UI y la lógica de dominio del juego.

## Comandos de interacción

### `startGame(config)`
- Entrada:
  - `totalPairs: number` (requerido, >= 2)
- Efecto esperado:
  - Inicializa `Partida` en estado `en_curso`.
  - Genera `2 * totalPairs` cartas.
  - Coloca todas las cartas en `boca_abajo`.

### `selectCard(cardId)`
- Entrada:
  - `cardId: string` (requerido)
- Precondiciones:
  - Partida en `en_curso`.
  - Turno no está en `evaluando`.
  - Carta no está en `emparejada`.
- Efecto esperado:
  - Si es primera selección: carta pasa a `boca_arriba`.
  - Si es segunda selección válida: carta pasa a `boca_arriba` y el turno entra en `evaluando`.

## Eventos/Resultados observables

### `onTurnResolved(result)`
- `result.isMatch: boolean`
- `result.firstCardId: string`
- `result.secondCardId: string`
- `result.moves: number`

### `onGameFinished(summary)`
- `summary.totalMoves: number`
- `summary.totalPairs: number`
- `summary.completedAt: number`

## Reglas contractuales
- El sistema MUST aceptar máximo dos selecciones por turno.
- El sistema MUST ignorar selección duplicada de la misma carta dentro del mismo turno.
- El sistema MUST ignorar selecciones mientras `turn.phase = evaluando`.
- Una carta `emparejada` MUST permanecer visible y no interactuable.
- El juego MUST emitir `onGameFinished` al descubrir todas las parejas.

## Códigos de error lógicos
- `GAME_NOT_ACTIVE`: la partida no está en curso.
- `CARD_NOT_FOUND`: el `cardId` no existe en el tablero activo.
- `CARD_NOT_INTERACTABLE`: la carta no puede seleccionarse en el estado actual.
- `TURN_LOCKED`: el turno está en evaluación y no admite nuevas selecciones.
