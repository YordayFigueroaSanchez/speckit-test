# Quickstart: Juego de Memoria con Cartas

## Prerrequisitos
- Node.js instalado.
- Dependencias del proyecto instaladas (`npm install`).

## Ejecución local
1. Ejecutar `npm start`.
2. Abrir `http://localhost:4200/`.

## Escenarios de validación rápida

### Escenario 1: Flujo básico de turno (P1)
1. Iniciar partida.
2. Tocar una carta y verificar que se voltea.
3. Tocar una segunda carta y verificar evaluación de pareja.

Resultado esperado:
- El sistema permite exactamente dos selecciones por turno.

### Escenario 2: Pareja correcta e incorrecta (P2)
1. Resolver una pareja correcta.
2. Intentar una combinación incorrecta.

Resultado esperado:
- Pareja correcta queda descubierta.
- Pareja incorrecta vuelve a ocultarse tras intervalo breve.

### Escenario 3: Fin de juego (P3)
1. Completar todas las parejas.

Resultado esperado:
- Estado de partida finalizada visible.
- No se permiten nuevas jugadas efectivas.

## Pruebas
- Ejecutar `npm test` para validar pruebas unitarias/componentes.

## Resultado de validación (2026-03-03)
- Build: `npm run build` ✅ completado.
- Tests headless: `npx ng test --watch=false --browsers=ChromeHeadless` ✅ 11/11 exitosas.
- Flujo validado: inicio de partida, selección de cartas, resolución de turno y finalización.

## Validación de diseño (2026-03-04)

- Prueba específica de componente: `npx ng test --watch=false --browsers=ChromeHeadless --include=src/app/game/components/memory-game-page.component.spec.ts` ✅ 3/3.

### Angular Material
- Botón de reinicio implementado con `mat-stroked-button`.
- Contenedor de estado implementado con `mat-card`.
- Feedback de evaluación implementado con `mat-spinner` durante `turn.phase = evaluando`.

### Mobile-first
- Ancho 360px: grid base de 2 columnas, interacción completa y lectura de estados sin desborde.
- Ancho 768px: grid de 3 columnas aplicado por `min-width: 640px`.
- Ancho 1280px: grid de 4 columnas aplicado por `min-width: 1024px`.

Resultado esperado:
- La UI escala de móvil a desktop con breakpoints ascendentes y mantiene jerarquía visual clara.
