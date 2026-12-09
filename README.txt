# SEEDLOG v0.2 — PWA

## Contenido
- `index.html`: aplicación completa.
- `manifest.webmanifest`: metadatos PWA.
- `sw.js`: caché offline.
- `icon.svg`: icono de aplicación.

## Datos
La primera apertura carga 59 partidas históricas transcritas desde la imagen compartida el 8-12-2026. El arquetipo propio no se completa porque no estaba especificado en la fuente. Los datos se guardan en `localStorage` del navegador.

## Instalar en iPhone
1. Publica el contenido de esta carpeta en un hosting HTTPS (por ejemplo GitHub Pages o Netlify).
2. Abre la URL publicada en Safari.
3. Pulsa Compartir → Añadir a pantalla de inicio.
4. Abre SEEDLOG desde el nuevo icono.

## Funciones
- Dashboard con win rate, récord, racha y comparación primero/segundo.
- Match Log con alta, edición, eliminación, búsqueda y filtros.
- Matchups por arquetipo y color.
- Registro de torneos.
- Catálogo de arquetipos (no es deck builder).
- Exportación e importación JSON.
- Service worker para caché offline después de la primera carga.
