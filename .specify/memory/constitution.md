<!--
Sync Impact Report
- Version change: plantilla-inicial-sin-versionado → 1.0.0
- Modified principles:
	- Principio 1 de plantilla → I. Idioma Único: Español Obligatorio
	- Principio 2 de plantilla → II. UX Minimalista y Enfoque en Claridad
	- Principio 3 de plantilla → III. Stack de UI Estandarizado (Angular + Tailwind)
	- Principio 4 de plantilla → IV. Calidad Verificable por Escenario
	- Principio 5 de plantilla → V. Simplicidad Técnica y Cambios Pequeños
- Added sections:
	- Restricciones de Implementación
	- Flujo de Trabajo y Puertas de Calidad
- Removed sections: Ninguna
- Templates requiring updates:
	- ✅ updated: .specify/templates/plan-template.md
	- ✅ updated: .specify/templates/spec-template.md
	- ✅ updated: .specify/templates/tasks-template.md
	- ⚠ pending: .specify/templates/commands/*.md (directorio no existe en este repositorio)
	- ✅ updated: README.md
	- ✅ updated: SPECKIT.md
	- ✅ updated: .github/agents/speckit.specify.agent.md
	- ✅ updated: .github/agents/speckit.plan.agent.md
	- ✅ updated: .github/agents/speckit.tasks.agent.md
	- ✅ updated: .github/agents/speckit.checklist.agent.md
- Follow-up TODOs:
	- Ninguno
-->

# SpeckitTest Constitution

## Core Principles

### I. Idioma Único: Español Obligatorio
Toda documentación del proyecto, especificaciones funcionales, planes de implementación,
tareas, checklists y reportes de análisis MUST redactarse en español. Se permite mantener
nombres técnicos (por ejemplo, Angular, Tailwind, API, SSR) en su idioma original cuando
su traducción reduzca precisión. Rationale: un idioma único evita ambigüedad y reduce costo
de revisión entre equipos.

### II. UX Minimalista y Enfoque en Claridad
Toda propuesta de interfaz MUST priorizar flujos simples, jerarquía visual clara y menor
carga cognitiva posible. Cada historia de usuario MUST poder completarse con el menor
número razonable de pasos, y toda complejidad visual o funcional adicional MUST justificarse
por valor directo al usuario. Rationale: la simplicidad mejora adopción, mantenibilidad y
consistencia de experiencia.

### III. Stack de UI Estandarizado (Angular + Tailwind)
Las interfaces de usuario MUST implementarse con Angular y Tailwind CSS como stack base.
No se deben introducir frameworks de UI alternativos ni sistemas de estilos paralelos salvo
decisión explícita de enmienda constitucional. Rationale: un stack consistente acelera la
entrega, evita fragmentación y simplifica soporte técnico.

### IV. Calidad Verificable por Escenario
Cada especificación MUST incluir escenarios de aceptación claros, casos límite relevantes y
criterios de éxito medibles. Cada plan MUST declarar puertas de calidad alineadas con esta
constitución antes de iniciar implementación. Las tareas MUST mantener trazabilidad explícita
hacia historias de usuario o requisitos. Rationale: requisitos verificables reducen retrabajo
y permiten validación objetiva.

### V. Simplicidad Técnica y Cambios Pequeños
Cada cambio MUST ser el mínimo necesario para resolver el objetivo planteado y MUST evitar
sobrediseño. Se SHOULD preferir decisiones reversibles, iteraciones pequeñas y eliminación de
complejidad accidental. Rationale: cambios acotados reducen riesgo, facilitan revisión y
mantienen velocidad sostenida.

## Restricciones de Implementación

- El frontend oficial del proyecto MUST mantenerse en Angular.
- El sistema de estilos MUST basarse en utilidades de Tailwind CSS.
- Nuevos componentes visuales MUST respetar el enfoque minimalista y accesible.
- Documentación técnica y funcional MUST mantenerse en español en archivos del repositorio.

## Flujo de Trabajo y Puertas de Calidad

- Toda iniciativa MUST iniciar con especificación en español basada en escenarios de usuario.
- Todo plan MUST incluir un apartado de Constitution Check con validación explícita de:
	1) idioma español obligatorio, 2) UX minimalista, 3) stack Angular + Tailwind,
	4) criterios medibles y trazabilidad.
- Toda lista de tareas MUST organizarse por historias de usuario para habilitar entrega
	incremental y validación independiente.
- Revisiones de PR MUST rechazar cambios que violen principios constitucionales sin enmienda.

## Roles y Agentes Especializados

### Agente de Diseño (UI/UX Expert)
* **Responsabilidad:** Garantizar que la interfaz sea estética, funcional y coherente con el ecosistema Angular.
* **Mandato:** Validar cada plan técnico (`/plan`) antes de la implementación. Debe asegurar que los componentes sean responsivos y sigan la jerarquía visual definida.
* **Enfoque:** Mobile-first y accesibilidad WCAG 2.1.

## Estándares de Interfaz (UI/UX) para Angular

### Sistema de Componentes y Frameworks
* **Librería Core:** **Angular Material** para componentes complejos (tablas, diálogos, formularios).
* **Estilos de Utilidad:** **Tailwind CSS** para layouts, espaciados y micro-ajustes.
* **Feedback Visual:** Es obligatorio el uso de `mat-spinner` o Skeleton Screens en toda operación asíncrona (`Observable` / `Promise`).

### Gestión de Recursos y Assets (Regla de Directorio)
* **Ubicación de Archivos:** Todos los recursos externos (imágenes de marca, logos, configuraciones JSON o iconos personalizados) **deben cargarse desde el directorio ubicado al mismo nivel que el script o raíz del proyecto** (ej. `../assets-externos/`).
* **Implementación:** El Agente de Diseño debe verificar que las rutas en el código Angular permitan esta estructura de carpetas compartidas sin rutas absolutas "hardcodeadas".

---

## Guía de Estilo y Tokens de Diseño

### Paleta de Colores (Brand Tokens)
El Agente de Diseño aplicará estos colores de forma consistente:

| Token | Color (HEX) | Uso Principal |
| :--- | :--- | :--- |
| **Primario** | `#1976D2` | Botones de acción, Headers, elementos activos. |
| **Secundario** | `#26C6DA` | Iconografía de apoyo, acentos y badges. |
| **Superficie** | `#F8FAFC` | Fondo general de la aplicación (Background). |
| **Texto** | `#1E293B` | Títulos y cuerpo de texto para alta legibilidad. |
| **Error** | `#EF4444` | Alertas, validaciones de formularios y estados críticos. |

### Jerarquía Tipográfica
Para mantener la armonía visual, se utilizarán los siguientes pesos y tamaños basados en la escala de Angular Material:
* **H1 (Headline):** 32px / Bold / Color Texto.
* **H2 (Title):** 24px / Semi-bold / Color Texto.
* **Body:** 16px / Regular / Color Texto.
* **Caption:** 12px / Medium / Color Secundario.

---

## Flujo de Trabajo del Agente de Diseño

1.  **Revisión de Especificación:** Analizar el `/specify` para identificar necesidades de usuario.
2.  **Propuesta de Mockup:** Antes de codificar, describir la estructura visual (ej. "Usaremos una `mat-card` con el color de Superficie y un botón Primario").
3.  **Validación de Implementación:** Tras el comando `/implement`, verificar que el HTML/SCSS generado respete los colores y la carga de archivos desde el directorio de nivel superior.

## Governance

Esta constitución prevalece sobre convenciones de trabajo de menor jerarquía dentro del
repositorio. Toda enmienda MUST incluir: (a) motivación, (b) impacto en plantillas y guías,
y (c) estrategia de migración si aplica.

Política de versionado constitucional:
- MAJOR: eliminación o redefinición incompatible de principios/gobernanza.
- MINOR: adición de principios, secciones o requisitos normativos nuevos.
- PATCH: aclaraciones editoriales sin cambio semántico.

Cumplimiento:
- Cada plan y cada revisión de cambios MUST verificar conformidad con esta constitución.
- Incumplimientos detectados MUST corregirse antes de aprobar implementación o merge.

**Version**: 1.0.0 | **Ratified**: 2026-03-03 | **Last Amended**: 2026-03-03
