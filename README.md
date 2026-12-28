# Glitter

Sitio estático construido con Astro, Tailwind CSS y React.

## Desarrollo individual con trunk-based development

- `main` es el único tronco permanente y debe mantenerse siempre desplegable.
- Para un cambio acotado, trabaja directamente sobre `main`; para uno que necesite revisión, usa una rama breve y un pull request pequeño hacia `main`.
- Integra cambios pequeños con frecuencia. Evita ramas de larga duración y usa flags si una funcionalidad incompleta necesita integrarse antes de activarse.
- Antes de integrar, ejecuta `npm ci`, `npm run check` y `npm run build`. El flujo de GitHub Actions repite estas comprobaciones en cada pull request.

## Despliegue continuo

Cada push a `main` ejecuta las comprobaciones y, si pasan, despliega `dist/` a GitHub Pages. Los pull requests solo validan el build y no publican. El flujo también se puede iniciar manualmente desde la pestaña **Actions**.

La URL del sitio es `https://ramjor.github.io/Glitter/`. GitHub Pages debe estar configurado para publicar mediante **GitHub Actions** (Settings → Pages → Build and deployment).

## Comandos

- `npm run dev`: servidor local de desarrollo.
- `npm run check`: diagnóstico de tipos y plantillas Astro.
- `npm run build`: genera el sitio estático en `dist/`.
- `npm run preview`: previsualiza el build local.
