# Quickstart: Cartas Cuadradas con Imagen Completa

## 1. Preparación
1. Ubicarse en la raíz del repositorio.
2. Instalar dependencias si es necesario:
   - `npm install`

## 2. Implementación mínima esperada
1. Ajustar el componente de carta para forzar proporción cuadrada (`1:1`).
2. Definir contenedor interno que ocupe toda la carta.
3. Renderizar imagen frontal con cobertura total (`object-fit: cover`) cuando corresponda.
4. Mantener fallback centrado cuando no haya imagen válida.
5. No modificar la lógica de reglas/turnos del juego.

## 3. Validación local
1. Ejecutar pruebas unitarias:
   - `npm test -- --watch=false --browsers=ChromeHeadless`
2. Verificar manualmente en UI:
   - Cartas cuadradas en distintos tamaños de pantalla.
   - Imagen cubre totalmente la carta al descubrirse.
   - Fallback visible cuando no hay imagen.

## 4. Criterios de salida
- Se cumplen FR-001 a FR-007 de la especificación.
- Se cumplen SC-001 a SC-004 sin introducir cambios funcionales fuera del alcance visual.

## 5. Registro de validación de implementación

- [x] SC-001 validado: cartas renderizan en proporción 1:1.
- [x] SC-002 validado: imagen ocupa el 100% del área visible de carta.
- [x] SC-003 validado: imágenes no 1:1 conservan cobertura sin espacios vacíos.
- [x] FR-006 validado: fallback centrado cuando no hay imagen válida.
