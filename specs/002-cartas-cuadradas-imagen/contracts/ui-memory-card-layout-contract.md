# Contrato UI: Layout de Carta de Memoria

## Propósito
Definir el contrato visual y de renderizado del componente de carta para asegurar proporción cuadrada y cobertura total de imagen.

## Componente
`MemoryCardComponent`

## Entradas (Inputs)
- `card` (requerido)
  - `id: string`
  - `state: 'boca_abajo' | 'boca_arriba' | 'emparejada'`
  - `faceValue: string`
  - `isInteractable: boolean`
- `disabled` (opcional, default `false`)

## Salidas (Outputs)
- `selectCard(cardId: string)` cuando la carta es seleccionable.

## Reglas de presentación obligatorias
1. El elemento raíz de carta MUST mantener proporción `1:1`.
2. El contenido visible de carta MUST ocupar el 100% del ancho y alto de la carta.
3. Si `faceValue` representa imagen válida y la carta está visible, MUST renderizarse `<img>` con:
   - `width: 100%`
   - `height: 100%`
   - `object-fit: cover`
4. El contenedor de carta MUST evitar desbordes visibles (`overflow: hidden`) para respetar bordes.
5. Si no hay imagen válida, MUST renderizar fallback centrado.

## Reglas de accesibilidad
- El estado de carta MUST comunicarse desde el control interactivo principal (`aria-label` del botón).
- La imagen frontal no debe duplicar semántica de estado.

## Criterios de cumplimiento verificables
- Carta cuadrada en breakpoints soportados.
- Imagen sin espacios vacíos internos cuando existe recurso válido.
- Fallback visible y centrado cuando no existe recurso válido.
- Sin cambios en reglas de interacción de turnos del juego.

## Estado de consistencia
- Revisado contra implementación visual el 2026-03-05.
- Sin cambios funcionales en reglas de dominio ni contrato de eventos del juego.
