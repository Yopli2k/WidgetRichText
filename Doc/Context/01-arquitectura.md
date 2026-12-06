# Arquitectura

El plugin añade el widget `richtext` a los XMLView: un `<textarea>` sobre el que arranca un editor TinyMCE (edición community). Son tres piezas: una clase PHP, un archivo JavaScript y la librería versionada en el repositorio.

## Cómo es hoy

- `Lib/Widget/WidgetRichtext.php` extiende `WidgetTextarea` del core. Hereda el `<textarea>` y el tratamiento de `rows`, y añade la clase CSS `widget-tinymce`, la carga de los assets, los atributos `data-*` que configuran el editor y un `show()` que devuelve texto sin formato para listados y exportaciones.
- `Assets/JS/WidgetRichText.js` busca los elementos `.widget-tinymce` al evento `load` y llama a `tinymce.init()` una vez por elemento, con `target`.
- `node_modules/tinymce` es la librería. Se carga desde `Plugins/WidgetRichText/node_modules/...`, no desde `Dinamic`; el JavaScript propio sí se carga desde `Dinamic/Assets/JS/`.
- `Langs/*.js` son los packs de idioma de la interfaz del editor, que TinyMCE publica aparte de la librería ([03-idiomas.md](03-idiomas.md)).
- `Init.php` está vacío: el plugin no tiene tablas, modelos, controladores ni extensiones. No depende de otros plugins (`facturascripts.ini` sin `require`); `min_version` 2026.5.

## El nombre de la clase

La clase se llama `WidgetRichtext`, con la `t` minúscula, y no es una errata. El core compone el nombre a partir del atributo `type` del XMLView como `'Widget' . ucfirst($type)` (`ColumnItem::loadWidget()`), así que `type="richtext"` busca exactamente `WidgetRichtext`. Si no la encuentra, el core no da error: cae al widget de texto normal.

## El contrato entre PHP y JavaScript

Todo lo que depende de la vista o de la instalación viaja en atributos `data-*` del `<textarea>`:

- `data-height`: la medida CSS del atributo `height` del XMLView, filtrada por `fixHeight()`, que descarta cualquier valor que no parezca una medida porque acaba en un estilo.
- `data-rows`: solo si el XMLView declaró `rows` (`$rowsDefined`). `WidgetTextarea` siempre pinta `rows="3"` por defecto, y el JavaScript no podría distinguir ese valor del declarado.
- `data-language` y `data-language-url`: el pack de idioma y su URL con el prefijo de la instalación. Si no hay pack para el idioma del usuario no se emite ninguno.
- `readonly`: no lleva atributo propio. `BaseWidget` lo pone en el `<textarea>` y el JavaScript se lo pasa a TinyMCE, que no lo lee del elemento.

El alto lo calcula `widgetRichTextHeight()`: manda `data-height`; si no, `rows * 24 + 80` píxeles; si no, 250.

## Por qué

- Un `tinymce.init()` por elemento en lugar de uno con `selector`: `height` es una opción de la llamada, y con una sola llamada todos los editores de la página compartían alto ([0002](Decisiones/0002-un-editor-por-elemento.md)).
- El idioma y la URL los resuelve PHP porque es el único lado que conoce la ruta base de la instalación y los packs que hay en disco ([0003](Decisiones/0003-idioma-resuelto-en-php.md)).
- `addEventListener('load', ...)` y no `window.onload = ...`: la asignación anulaba los manejadores de la página y de otros plugins (`8c53a63`).

## Al cambiarlo

- Un atributo nuevo del XMLView se lee en el constructor, se emite en `inputHtmlExtraParams()` y se lee en el JavaScript desde `element.dataset`.
- No uses `window.onload`.
- Si cambias la barra de herramientas o la de menús, revisa el `+ 80` de `widgetRichTextHeight()`: es el espacio de la barra de herramientas y la de estado.
