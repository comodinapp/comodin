# Comodín

¿Te falta uno? Siempre hay un comodín. Los turnos fijos de pádel de todos los clubes de la zona en un solo lugar. Cuando falta alguien, se publica la búsqueda y se suma quien quiera, con aprobación de quien publica.

- **Login:** Google, con Firebase Authentication.
- **Datos:** Cloud Firestore. Las reglas de seguridad están en `firestore.rules`.
- **Medición:** Google Analytics para Firebase, con eventos `login`, `perfil_guardado`, `turno_creado`, `busqueda_publicada`, `pedido_enviado`, `pedido_aceptado`, `pedido_rechazado` y `busqueda_cerrada`.
- **Publicación:** GitHub Pages, desde la rama `main`.

## Archivos
- `index.html`: la app.
- `config.js`: configuración pública del proyecto de Firebase.
- `backend.js`: SDK de Firebase empaquetado, generado desde `src/backend.js`.
- `manifest.webmanifest` e íconos: permiten instalarla en el celular.

## Regenerar backend.js
```
npm install
npx esbuild src/backend.js --bundle --minify --format=iife --target=es2019 --outfile=backend.js
```

## Versión online y versión de prueba
- **Online:** https://comodinapp.github.io/comodin/, la raíz del repo.
- **Prueba:** https://comodinapp.github.io/comodin/prueba/, la carpeta `prueba/`. Usa colecciones con el prefijo `prueba_` en el mismo proyecto de Firebase y no registra métricas.
- **Para pasar un cambio a online:** se prueba primero en `prueba/` y, cuando está aprobado, se copia `prueba/index.html` a la raíz.
