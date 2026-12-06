# Puntos delicados

Lo que se rompe con facilidad al tocar el plugin o al actualizar TinyMCE.

## Cómo es hoy

- **`node_modules/tinymce` va versionado.** El `.gitignore` lo consigue con el par `/node_modules/*` y `!/node_modules/tinymce/`, en ese orden. Una regla `/node_modules/` (sin `*`) ignoraría el directorio entero, git no entraría en él y la excepción dejaría de aplicarse. El script `create-doc-structure.py` de fs-dev la da como pendiente, y no se añade a propósito.
- **Actualizar TinyMCE** es `npm install` y versionar el resultado. Al saltar de versión mayor hay que comprobar que `license_key: 'gpl'` sigue declarando la edición community, que `height` acepta cadenas (`100vh`, `calc(...)`), que no desaparece ningún plugin ni botón de la lista y que las opciones usadas no están entre las eliminadas. Los packs de `Langs/` se actualizan aparte ([03-idiomas.md](03-idiomas.md)).
- **La configuración del editor está escrita en el JavaScript.** No hay ajustes en el panel de control; cambiar la barra o los plugins es tocar `Assets/JS/WidgetRichText.js`.
- **Skin fija `oxide`.** FacturaScripts no tiene tema oscuro; seguir `prefers-color-scheme` dejaba un editor oscuro dentro de una página clara (quitado en `239f0bc`).
- **`block_formats` se escribe en inglés**: el pack de idioma traduce los nombres.
- **`readonly` hay que pasarlo a mano**: TinyMCE no lo lee del elemento, y antes de la 2.04 un campo de solo lectura se podía editar y se enviaba al guardar.
- **`rows` declarado cambia el alto.** Hasta la 2.02 se ignoraba; desde entonces las vistas que lo declaraban cambian de alto. En la 2.04 la suma fija pasa de 120 a 80 píxeles al quitar la barra de menús, para que el área de texto quede igual.

## Por qué

Cada punto sale de un error ya corregido o de un cambio de versión de TinyMCE: `ea5cc03` (alto fijo), `8c53a63` (alto configurable, idiomas y `window.onload`), `239f0bc` (TinyMCE 8, `readonly`, exportaciones, imágenes y skin).

## Al cambiarlo

Prueba un formulario con dos editores de alto distinto, un campo `readonly`, un usuario en un idioma con pack con país (`pt_BR`) y otro sin pack, un listado y su exportación a CSV, y una instalación en subcarpeta.
