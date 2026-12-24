# Foco (app personal de productividad, pensada para TDAH)

- PWA en GitHub Pages: https://urouno.github.io/foco/ (repo `urouno/foco`, rama `main`).
- Archivos: index.html, manifest.json, sw.js e íconos PNG. **Sube la versión de CACHE en sw.js con cada cambio** (desde v88 la app abre con la copia guardada: sin subirla, nadie recibe lo nuevo). Sube también `manifest.json?v=` en index.html si cambia el manifiesto.
- Todo dato que llegue de la hoja pasa por `sanear` / `leerJ` antes de usarse. Las tareas hechas con notas no se descartan.
- El flujo de la app es **Ingresa → Planifica → Ejecuta**, más el panel de Progreso.
  - Las secciones son **Hoy** (tareas principales, demás de hoy y agenda), **Tablero** (5 columnas; en escritorio las tarjetas se arrastran; en el teléfono es una columna a la vez, con renglones compactos y flechas ‹ ›) y **Hábitos**. Enfoque y Progreso se abren desde ellas.
  - La **Bandeja** (con **Mente**, ordena pensamientos sin IA) ya no está en el menú: se captura con el botón flotante «+» del teléfono (globo = tareas por organizar; en Hábitos agrega un hábito) o con «Capturar» en escritorio, y se abre desde «Por organizar» en Hoy o en la hoja de captura.
- Tiene versión de escritorio (≥1024 px, con barra lateral y atajos N, 1–3, F, H, M, ?, Espacio y Esc) en el mismo código. **No rompas la versión móvil.**
- Base de datos: Google Sheets vía Apps Script (web app `/exec` + clave). Los widgets se hacen con Claude; ya no se usa Scriptable.
  - Si cambias Code.gs: Implementar → Gestionar implementaciones → Editar → Nueva versión.
- Diseño: minimalista, sin saturar, accesible y sin distracciones.
- Push por HTTPS con el llavero de macOS. Si pide el token, lo escribo yo en la terminal; tú nunca lo manejes.
- `AGENTS.md`, `CLAUDE.md` y `BITACORA.md` se publican en GitHub para que las sesiones en la nube los lean: el repositorio es público, así que no escribas nada privado. La bitácora se guarda y sube junto con los cambios.

## Cómo trabajar (para cualquier asistente: Claude o Antigravity)
- Responde en español y en lenguaje sencillo, sin jerga.
- Antes de cambiar el diseño, lee las reglas en `~/.claude/skills/apps-web/diseno-ux.md` (solo existe en la Mac; en la nube, avisa que no las tienes).
- **Bitácora:** al empezar, lee las últimas entradas de `BITACORA.md` (en la raíz del proyecto). Al terminar un trabajo con cambios, agrega arriba una entrada corta: fecha, herramienta, qué se hizo, qué falta y si ya se subió a GitHub. Sin claves ni datos personales.

## Sincronización con GitHub
- Antes de cambiar código: trae lo último de `main` (`git pull --ff-only` en la carpeta principal). Si hay cambios sin guardar o no se puede sin mezclar, avisa antes de tocar nada.
- Guardar y subir (commit y push) solo cuando Arturo lo pida, porque publica la app. Si algo queda sin subir, anótalo en la bitácora.
- Para gastar poco: de la bitácora lee solo las 3 entradas más recientes y conserva máximo 10, de pocas líneas cada una.
