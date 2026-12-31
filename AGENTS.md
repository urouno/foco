# Foco (app personal de productividad, pensada para TDAH)

- PWA en GitHub Pages: https://urouno.github.io/foco/ (repo `urouno/foco`, rama `main`).
- Archivos: index.html, manifest.json, sw.js e íconos PNG. **Sube la versión de CACHE en sw.js con cada cambio** (desde v88 la app abre con la copia guardada: sin subirla, nadie recibe lo nuevo). Sube también `manifest.json?v=` en index.html si cambia el manifiesto.
- Todo dato que llegue de la hoja pasa por `sanear` / `leerJ` antes de usarse. Las tareas hechas con notas no se descartan.
- El flujo de la app es **Ingresa → Planifica → Ejecuta**, más el panel de Progreso.
  - Las secciones son **Hoy** (pestañas Prioridades y Agenda; en escritorio, las dos a la vez), **Tablero** («Por estado» con 5 columnas —En curso, Próximas, Algún día, En pausa y Hechas— y «Proyectos» con avance, subtareas y grupos de proyectos; en el teléfono es una columna a la vez, con flechas ‹ ›) y **Hábitos** (semana L a D por momento del día). Hay hasta **dos** prioridades pendientes a la vez (`MAX_TOP`); al completar una se puede agregar otra. Enfoque y Progreso se abren desde los tres puntos de Hoy en el teléfono y desde la barra lateral en escritorio.
  - La **Bandeja** (con **Mente**, ordena pensamientos sin IA) no está en el menú del teléfono: se captura con el botón ⊕ de la barra o con «Capturar» en escritorio, y se abre desde «Por organizar» en Hoy o en la hoja de captura.
  - **Regla:** lo nuevo entra en «Algún día» mientras no se diga otra cosa (una fecha, Hoy o el botón de otra columna). Está en `nuevaTarea`.
  - **Proyectos y grupos** se ordenan arrastrando su encabezado o los puntos (`soltarProyecto`, `ordenarGrupos`; el orden va en `ajustes.proyOrd` y en el orden de `ajustes.grupos`). La página de un proyecto lleva **notas y enlaces** fijos (`S.fichas`, filas «ficha:id» de Ajustes; los enlaces pasan por `rUrl`: solo http y https).
  - Las tareas pueden tener **subtareas** (`pasos`): la primera sin hacer es el «Siguiente paso». En todas partes (tarjeta, Proyectos y Hoy) se reordenan desde los puntos y no llevan marcapáginas (`filaPaso`); en Hoy van en un desplegable siempre cerrado al entrar (`htmlSub`).
- Tiene versión de escritorio (≥1024 px, con barra lateral y atajos C o N, 1–3, F, H, M, ?, Espacio y Esc; desde 1280 px el detalle, la captura y los hábitos se abren en un panel fijo a la derecha) en el mismo código. **No rompas la versión móvil.**
- Base de datos: Google Sheets vía Apps Script (web app `/exec` + clave). Los widgets se hacen con Claude; ya no se usa Scriptable.
  - Si cambias Code.gs: Implementar → Gestionar implementaciones → Editar → Nueva versión.
- Diseño: minimalista, sin saturar, accesible y sin distracciones. Desde v114, estilo «Marcapáginas»: blanco, tinta negra, grises y un solo acento naranja (marcapáginas, ▶, «Ahora» y reloj); letra Plus Jakarta Sans. Desde v115: el fondo cálido (`--sig`) se usa solo en lo que sigue, salvo en el Tablero, donde esa tarea va en blanco con filo negro (v118); el gris es para lo elegido; el rojo (`--hot`) solo para lo vencido y eliminar; las listas del Tablero llevan cada una su color (fondo suave, título oscuro; variables `--t-…` y `--n-…`); en Hoy, los textos empiezan a 36 px del margen; negrita solo en títulos y en la tarea que sigue. Desde v123: trama de puntos muy tenue en el encabezado y, en escritorio, también en el espacio libre del menú (`--pt`, `--pt-l`, `--pt-o`), sin pasar detrás de los textos del menú. Desde v121: cada momento de Hábitos con su fondo (`--h-…`) y el estado de cada tarea en Proyectos con el color de su lista. Sus estilos están en la última capa de `index.html`, entre «Marcapáginas» y «fin Marcapáginas»: esa capa manda sobre las anteriores.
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
