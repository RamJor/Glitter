# AGENTS.md — Glitter

Sitio estático con **Astro (output `static`)** + **Tailwind CSS** + **islas interactivas en React**.

> Estado actual: proyecto base scaffoldeado (Astro 7 estático + Tailwind CSS 4 + integración React 19 para islas), sin funcionalidades de negocio. Los scripts disponibles y verificados son los de `package.json`; si cambian, actualiza esta sección. No inventes scripts ni instales dependencias sin autorización explícita.

## Comandos

- `npm run dev`: inicia el servidor de desarrollo.
- `npm run build`: genera el build estático en `dist/`.
- `npm run preview`: sirve localmente el build de `dist/`.
- `npm run check`: ejecuta `astro check` (diagnóstico de tipos y plantillas).

## Stack y restricciones

- **Astro estático**: el build produce HTML/CSS/JS sin servidor. No introducir SSR, adapters ni endpoints dinámicos salvo petición explícita.
- **Tailwind** para todo el estilo. Evitar CSS ad-hoc e inline styles; estilos reutilizables vía clases/componentes.
- **React solo en islas** (`client:load|idle|visible|media`). No hidratar la página completa ni marcar componentes estáticos como interactivos.
- **Dependencias**: solo las autorizadas (Astro, Tailwind, React). Antes de añadir una, verificar `package.json` y pedir autorización; preferir capacidades nativas del stack.
- **Mobile First**: clases base para móvil y ampliar hacia arriba con `sm:`, `md:`, `lg:`. Nunca al revés (sin `max-*` salvo caso justificado).

## Estructura y capas (convención al crear archivos)

- `src/pages/`: rutas y composición de página. Sin lógica de negocio.
- `src/layouts/`: shell HTML, `<head>`, navegación y metadatos.
- `src/components/`: UI. `.astro` si es estático; `.tsx` **solo** si necesita interactividad (isla).
- `src/lib/`: lógica de dominio y utilidades puras (sin imports de Astro/React/DOM).
- `src/data/` (o `src/content/`): datos y contenido normalizado.

Dependencias entre capas solo hacia abajo: `pages → layouts/components → lib → data`. `src/lib/` nunca importa UI.

## Principios (aplicados a este stack)

- **KISS**: la solución más simple que funcione; sin abstracciones anticipadas.
- **DRY**: una fuente de verdad por dato, estilo o regla. Extraer al segundo uso real, no al primero.
- **Responsabilidad única**: un archivo/componente = una responsabilidad; presentación separada de lógica (lógica en `src/lib/`).
- **Mínimos elementos**: no crear archivos, componentes ni props sin uso real. Eliminar lo que sobre.
- **Normalización**: tokens de diseño y datos en un formato canónico; sin duplicar textos, colores ni estructuras de datos.
- **Fail-Fast**: validar datos/configuración en el borde y lanzar error explícito; prohibido silenciar fallos con valores por defecto ocultos.
- **Protección contra variaciones**: aislar lo cambiante (fuente de datos, formato, contenido) detrás de módulos/adaptadores para que el cambio no se propague.
- **Bajo acoplamiento**: componentes independientes que se comunican por props/eventos; evitar imports cruzados entre islas.
- **Encapsulamiento**: exponer solo la API mínima de cada módulo; estado de React local a la isla salvo necesidad real compartida.
- **Mobile First**: verificar cada cambio en viewport móvil antes que en escritorio.
- **Iterativo (feature by feature)**: entregas pequeñas y verificables; nada de refactors masivos mezclados con features.
- **Arquitectura evolutiva**: refactorizar al añadir funcionalidad; no diseñar para requisitos hipotéticos.
- **Arquitectura en capas**: respetar la dirección `pages → components → lib → data`.
- **Observer**: comunicación entre islas/componentes mediante `CustomEvent` (o bus acotado en `src/lib/`), no acoplando componentes entre sí.
- **Strategy**: variantes de comportamiento (formato, fuente de datos, render) como estrategias con interfaz común e intercambiables.
- **Builder**: construir objetos/configuraciones complejas paso a paso (p. ej. payloads o config de UI); evitar constructores con muchos parámetros posicionales.

Aplicar cada patrón (Observer, Strategy, Builder) solo cuando el problema lo pida; no forzarlo.

## Verificación antes de cerrar un cambio

- Ejecutar los scripts reales de `package.json` (típicamente `dev`, `build`, `check`/`astro check`).
- Confirmar que no se añadieron dependencias no autorizadas ni salidas de build (`dist/`, `.astro/`, `node_modules/`) al control de versiones.
