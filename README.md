# Three.js Onepage Modular con Vite

## Instalar desde cero

```bash
npm create vite@latest threejs-onepage-vite -- --template vanilla
cd threejs-onepage-vite
npm install
npm install three
```

Luego reemplaza los archivos por esta estructura:

```bash
index.html
package.json
vite.config.js
assets/style.css
src/main.js
src/core/content.js
src/core/scene.js
src/core/ui.js
src/sections/hero.js
```

## Correr en local

```bash
npm run dev
```

Vite abrirá el navegador automáticamente y servirá `index.html` desde la raíz.

## Build de producción

```bash
npm run build
npm run preview
```

## Editar contenido

- Cambia textos y métricas en `src/core/content.js`.
- Cambia escena 3D en `src/core/scene.js`.
- Cambia interacciones UI en `src/core/ui.js`.
- Cambia estilos en `assets/style.css`.
