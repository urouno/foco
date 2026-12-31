# Bitácora de Foco (lo más nuevo arriba)

## 2026-12-30 · Claude Code (proyectos que se mueven, notas y enlaces, textura y avisos)
- Hecho: proyectos y grupos se ordenan arrastrando (o con flechas) y un proyecto pasa de un grupo a otro; página del proyecto con notas y enlaces (se respaldan sin cambiar Code.gs); íconos en grupos y proyectos; estado de cada tarea en negritas con el color de su lista; textura tenue fija; fondo por momento en Hábitos; Progreso con las mismas pestañas en escritorio y teléfono. Caché v121.
- Avisos corregidos: ya no se pierden si algo se guarda justo a la hora ni si el equipo se durmió (hasta 15 min tarde); con Foco a la vista salen dentro de la app; al tocar uno ya no se abre otra app del mismo dominio; en escritorio se actualizan detrás de otras ventanas.
- Probado en navegador con datos inventados (320 a 1920 px, claro y oscuro, ratón y toque, dos equipos con una hoja simulada y los 7 tipos de aviso). No se tuvo a la vista `diseno-ux.md` (solo está en la Mac). Falta: probar en iPhone y con la hoja real. Con Foco cerrado, el iPhone no recibe avisos: haría falta un servicio aparte.
- Subido a GitHub: sí, a `main`.

## 2026-12-30 · Claude Code (subtareas de la tarjeta: se ordenan y sin prioridad)
- Hecho: en la tarjeta de la tarea y en Proyectos, las subtareas se ordenan arrastrando los puntos (o con flechas del teclado) y ya no llevan marcapáginas, fondo ni ▶ en la primera; todas se pueden quitar con la ✕. Un solo renglón de código para tarjeta, Proyectos y Hoy (`filaPaso`). Caché v120.
- Probado en navegador con datos inventados (320, 390, 1024 y 1440 px, claro y oscuro). No se tuvo a la vista `diseno-ux.md` (solo está en la Mac). Falta: probar en iPhone.
- Subido a GitHub: sí, a `main`.

## 2026-12-30 · Claude Code (agregar tras completar y subtareas en Hoy)
- Hecho: al completar una prioridad aparece «Agregar otra tarea» (el tope de dos cuenta solo las pendientes); en el Tablero de escritorio se quitó la bolita ▶; en Hoy (prioridades, otras, pendientes y Agenda) las subtareas van en un desplegable que empieza cerrado, sin marcapáginas, y se ordenan desde los puntos o con flechas del teclado. Caché v119.
- Probado en navegador con datos inventados (320, 390, 1024 y 1440 px, claro y oscuro, con y sin animaciones). No se tuvo a la vista `diseno-ux.md` (solo está en la Mac). Falta: probar en iPhone.
- Subido a GitHub: sí, a `main`.

## 2026-12-30 · Claude Code (dos prioridades y menús)
- Hecho: hasta dos prioridades por día (si había una tercera pendiente, pasa a «Otras tareas»); en Tablero, la prioridad va en blanco con filo negro y marcapáginas más pequeño; barra lateral: Enfoque, Progreso, Bandeja; en el teléfono, los tres puntos de Hoy llevan Enfoque y ya no «Cerrar el día» (sigue en Agenda) ni «Ver solo Trabajo» (sigue en escritorio). Caché v118.
- Probado en navegador con datos inventados (390 y 1440 px, claro y oscuro). No se tuvo a la vista `diseno-ux.md` (solo está en la Mac). Falta: probar en iPhone.
- Subido a GitHub: sí, a `main`.

## 2026-12-30 · Claude Code (colores del Tablero, grupos de proyectos y «Algún día» por omisión)
- Hecho: cada lista del Tablero con su color (claro y oscuro) y orden nuevo: En curso, Próximas, Algún día, En pausa y Hechas; en escritorio la rueda ya desplaza cada lista y no regresa arriba al marcar; grupos de proyectos (crear, editar, mover, deshacer; van en ajustes, sin cambiar Code.gs); «Otras tareas» de Hoy se mueven desde toda la fila; lo nuevo sin fecha entra en Algún día. Caché v117.
- Probado en navegador con datos inventados (320, 390, 1024 y 1440 px, claro y oscuro). No se tuvo a la vista `diseno-ux.md` (solo está en la Mac). Falta: probar en iPhone y la sincronización de grupos con la hoja real.
- Subido a GitHub: sí, a `main`.

## 2026-12-29 · Claude Code (el marcapáginas viaja a lo que sigue)
- Hecho: al completar una subtarea, el marcapáginas y su fondo se deslizan hasta la siguiente; en Hoy y Tablero se despliega sobre la tarea que pasa a ser la siguiente; en Enfoque, el paso terminado sale y entra el nuevo. La lista de subtareas ya no parpadea al marcar. Apagado en Modo calma y «reducir movimiento». Caché v116.
- Probado en navegador con datos inventados (375, 390 y 1440 px, claro y oscuro, toques rápidos, desmarcar y Modo calma). No se tuvo a la vista `diseno-ux.md` (solo está en la Mac). Falta: probar en iPhone.
- Subido a GitHub: sí, a `main`.

## 2026-12-29 · Claude Code (diseño afinado con la skill mis-apps-y-widgets)
- Hecho: fondo cálido solo en lo que sigue; rojo propio para vencido y eliminar; letra menos apretada y menos negritas; todo Hoy alineado al mismo margen; Tablero con nombre, puntos y flechas en un renglón; Hábitos con los días una sola vez y hoy como lo más visible; ⊕ con círculo gris. Corregido: el «1» chocaba con el marcapáginas, el tachado cruzaba el renglón, «Repasar» salía en cajas pegadas y, en escritorio, el marcapáginas tapaba la casilla. Caché v115.
- Probado en navegador con datos inventados (320 a 1440 px, claro y oscuro, contraste, tocar, arrastrar, capturar y paso de v114 a v115 sin perder datos). No se tuvo a la vista `diseno-ux.md` (solo está en la Mac). Falta: probar en iPhone.
- Subido a GitHub: sí, a `main`.

## 2026-12-28 · Claude Code (rediseño «Marcapáginas»)
- Hecho: diseño nuevo en móvil y escritorio según las láminas de Arturo: blanco y negro con acento naranja, letra Plus Jakarta Sans, ícono nuevo, claro y oscuro. Hoy con pestañas, Tablero por estado y por proyectos, subtareas, Organizar en una pantalla, cierre del día una por una, Hábitos por semana, sesión de enfoque negra y Ajustes por renglones. Caché v114.
- Probado en navegador con datos inventados (320 a 1440 px, claro y oscuro; capturar, arrastrar, cerrar el día, planear, respaldo y paso de v113 a v114 sin perder datos). Falta: probar en iPhone y la sincronización de subtareas con la hoja real.
- Subido a GitHub: sí, a `main`.

## 2026-12-27 · Claude Code (Hoy más corto, pendientes sin alarma y constancia)
- Hecho: en Hoy cada tarea pendiente sale una sola vez (con hora → Agenda; sin hora → Otras de hoy); se ven 3 y el resto con «Ver más»; lo que ya pasó se pliega en «Más temprano». «Atrasadas» ahora es «Quedaron pendientes», sin rojo, y «Repasar» (una por una, con Deshacer) reemplaza «Mover todas a hoy». Cada hábito muestra «38 de los últimos 40 días» en vez de la racha. Caché v113.
- Probado en navegador con datos inventados (320, 390 y 1280 px, claro y oscuro). Falta: probar en iPhone. Ideas pendientes: comenzar con un toque, Enfoque más silencioso, cierre del día más corto y menos números.
- Subido a GitHub: sí, a `main`.

## 2026-12-25 · Antigravity (zonas táctiles en móvil y ajustes de auditoría)
- Hecho: ampliadas zonas táctiles a 44 px en flechas del Tablero, casillas, Filtrar, calendario de Hábito y botones de acción en móvil; animación `chispa` a 580 ms y texto por defecto «Continuar» en diálogos. Caché v112.
- Probado en navegador (0 errores JS, 0 desbordes). Falta: probar en iPhone.
- Subido a GitHub: sí, a `main`.

