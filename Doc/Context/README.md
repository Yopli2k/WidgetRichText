# WidgetRichText: contexto del equipo

Esta carpeta guarda **por qué el código es como es**: las decisiones que no se ven leyendo una sola clase, para que
todo el equipo y los agentes trabajen con el mismo contexto. Lee este índice y abre solo el tema o la decisión que
necesites.

Se puede dividir en tantos archivos y subcarpetas como haga falta; este índice dice qué hay en cada uno y se actualiza
en el mismo trabajo que cambia el código.

## Temas

- [`01-arquitectura.md`](01-arquitectura.md): piezas del plugin, por qué la clase es `WidgetRichtext` y el contrato `data-*` entre PHP y JavaScript.
- [`02-contenido-html.md`](02-contenido-html.md): cómo se escapa, guarda y muestra el HTML en formularios, listados y exportaciones, y por qué no hay imágenes.
- [`03-idiomas.md`](03-idiomas.md): cómo se elige el pack de idioma y qué hacer al añadir uno o actualizar TinyMCE.
- [`04-puntos-delicados.md`](04-puntos-delicados.md): `node_modules` versionado, actualizar TinyMCE y lo que conviene probar.
- [`05-evolucion.md`](05-evolucion.md): etapas del plugin según el historial git.

## Decisiones

- [`0001-tinymce-community-versionado.md`](Decisiones/0001-tinymce-community-versionado.md): por qué TinyMCE se instala con npm y va versionado en el repositorio.
- [`0002-un-editor-por-elemento.md`](Decisiones/0002-un-editor-por-elemento.md): por qué se arranca un editor por elemento y de dónde sale su alto.
- [`0003-idioma-resuelto-en-php.md`](Decisiones/0003-idioma-resuelto-en-php.md): por qué el idioma y su URL los resuelve PHP.
- [`0004-editor-reducido-para-notas.md`](Decisiones/0004-editor-reducido-para-notas.md): por qué el editor está reducido, sin imágenes y con skin clara.
