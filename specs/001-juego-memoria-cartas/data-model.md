# Data Model: Juego de Memoria con Cartas

## Entidad: Carta
- Descripción: Unidad del tablero que representa un valor emparejable.
- Campos:
  - `id: string` (único)
  - `pairId: string` (identifica la pareja)
  - `faceValue: string` (contenido visible al voltear)
  - `state: CartaState` (`boca_abajo` | `boca_arriba` | `emparejada`)
  - `isInteractable: boolean` (derivado del estado de turno)
- Reglas de validación:
  - `id` MUST ser único en el tablero.
  - Deben existir exactamente 2 cartas por cada `pairId`.
  - Una carta `emparejada` no puede volver a `boca_abajo`.

## Entidad: Turno
- Descripción: Estado transitorio de selección y evaluación de jugada.
- Campos:
  - `phase: TurnoPhase` (`esperando_primera` | `esperando_segunda` | `evaluando`)
  - `firstCardId: string | null`
  - `secondCardId: string | null`
  - `startedAt: number` (timestamp)
- Reglas de validación:
  - En `esperando_primera`, ambas selecciones MUST ser `null`.
  - En `esperando_segunda`, `firstCardId` MUST estar definido.
  - En `evaluando`, `firstCardId` y `secondCardId` MUST estar definidos y ser distintos.

## Entidad: Partida
- Descripción: Estado agregado del juego activo.
- Campos:
  - `id: string`
  - `status: PartidaStatus` (`en_curso` | `finalizada`)
  - `cards: Carta[]`
  - `turn: Turno`
  - `moves: number`
  - `matchedPairs: number`
  - `totalPairs: number`
- Reglas de validación:
  - `totalPairs = cards.length / 2`.
  - `status = finalizada` cuando `matchedPairs === totalPairs`.
  - `moves` incrementa solo cuando hay segunda selección válida.

## Relaciones
- `Partida` contiene muchas `Carta`.
- `Partida` contiene un `Turno` activo.
- Dos `Carta` con mismo `pairId` forman una pareja lógica.

## Transiciones de estado
1. Inicio de partida:
   - Todas las `Carta.state` pasan a `boca_abajo`.
   - `Turno.phase = esperando_primera`.
2. Primera selección válida:
   - Carta seleccionada: `boca_abajo -> boca_arriba`.
   - `Turno.phase = esperando_segunda`.
3. Segunda selección válida:
   - Segunda carta: `boca_abajo -> boca_arriba`.
   - `Turno.phase = evaluando`.
4. Resolución de turno:
   - Si `pairId` coincide: ambas cartas `-> emparejada`.
   - Si no coincide: ambas cartas `-> boca_abajo` tras espera breve.
   - `Turno.phase -> esperando_primera`.
5. Finalización:
   - Si `matchedPairs === totalPairs`: `Partida.status -> finalizada`.
