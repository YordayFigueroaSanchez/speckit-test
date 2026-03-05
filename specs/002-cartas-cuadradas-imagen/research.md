# Research: Cartas Cuadradas con Imagen Completa

## Objetivo
Resolver decisiones técnicas para garantizar cartas cuadradas y cobertura total de imagen sin alterar la lógica de juego.

## Decisiones

### 1) Proporción cuadrada de la carta
- Decision: Usar `aspect-ratio: 1 / 1` en el contenedor principal de la carta.
- Rationale: Es la forma más simple y mantenible de forzar proporción 1:1 en diseño responsive sin cálculos manuales.
- Alternatives considered:
  - `padding-top: 100%` con posicionamiento absoluto: funcional pero más complejo y menos legible.
  - Altura fija en píxeles: rompe adaptación responsive del tablero.

### 2) Imagen ocupando todo el espacio
- Decision: Renderizar imagen con `width: 100%`, `height: 100%` y `object-fit: cover` dentro de un contenedor de carta con `overflow: hidden`.
- Rationale: Garantiza cobertura total del área de carta y evita espacios vacíos con imágenes de proporciones diversas.
- Alternatives considered:
  - `object-fit: contain`: preserva imagen completa pero deja bandas vacías, incumpliendo requisito.
  - `background-image`: limita semántica y pruebas directas sobre elemento `img`.

### 3) Fallback cuando no hay imagen válida
- Decision: Mostrar contenido alternativo centrado (texto/emoji existente) cuando la carta visible no tenga recurso de imagen válido.
- Rationale: Mantiene jugabilidad y claridad visual en casos de datos incompletos.
- Alternatives considered:
  - Ocultar contenido: reduce claridad y puede confundir al jugador.
  - Imagen placeholder obligatoria: agrega dependencia visual no requerida por el alcance.

### 4) Accesibilidad mínima y consistencia
- Decision: Mantener semántica principal en el botón de carta (`aria-label` por estado) y tratar la imagen como contenido visual complementario cuando aplique.
- Rationale: Evita duplicación semántica y conserva una única fuente de estado para tecnologías asistivas.
- Alternatives considered:
  - Descripciones extensas en cada imagen: mayor ruido para lector de pantalla y complejidad innecesaria.

## Resultado de Fase 0
No quedan NEEDS CLARIFICATION abiertas para continuar con diseño e implementación.

## Cierre de implementación

- Se implementó `aspect-ratio: 1 / 1` en la carta para asegurar formato cuadrado.
- Se implementó renderizado condicional de imagen con cobertura total (`object-fit: cover`).
- Se implementó fallback centrado cuando `faceValue` no representa imagen válida.
- Se agregó validación unitaria de comportamiento visual de carta en componente dedicado.
