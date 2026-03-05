# Data Model: Cartas Cuadradas con Imagen Completa

## Entidades

## 1. CartaVisual
Representa la presentación de una carta en UI.

Campos:
- `id: string`
- `state: 'boca_abajo' | 'boca_arriba' | 'emparejada'`
- `faceValue: string` (puede ser emoji/texto o ruta de imagen)
- `isInteractable: boolean`
- `aspectRatio: '1:1'` (invariante visual)

Reglas de validación:
- La carta MUST renderizarse con proporción cuadrada en cualquier estado.
- Si `state` es `boca_abajo`, no se muestra imagen frontal.
- Si `state` es visible (`boca_arriba` o `emparejada`) y `faceValue` es imagen válida, la imagen MUST cubrir el 100% del área.
- Si `faceValue` no es imagen válida, MUST mostrarse fallback centrado.

## 2. RecursoGraficoCarta
Representa el origen visual para la cara de una carta.

Campos:
- `src: string`
- `tipo: 'imagen' | 'texto'`
- `esValido: boolean`

Reglas de validación:
- `tipo = imagen` cuando `src` coincide con patrón de URL/ruta soportada.
- `esValido = false` activa fallback visual.

## 3. ContenedorCarta
Superficie interna donde se dibuja el contenido visible de la carta.

Campos:
- `width: number`
- `height: number`
- `objectFit: 'cover'` (cuando hay imagen)
- `overflow: 'hidden'`

Reglas de validación:
- `width` y `height` resultan equivalentes por invariante 1:1.
- En modo imagen, `objectFit` MUST ser `cover`.

## Relaciones
- `CartaVisual` consume un `RecursoGraficoCarta` derivado de `faceValue`.
- `CartaVisual` se renderiza dentro de `ContenedorCarta`.

## Transiciones de estado relevantes
- `boca_abajo -> boca_arriba`: habilita renderizado de contenido frontal (imagen o fallback).
- `boca_arriba -> emparejada`: mantiene contenido frontal visible.
- `boca_arriba -> boca_abajo`: oculta contenido frontal.

Estas transiciones no cambian la lógica de juego; solo condicionan la representación visual.
