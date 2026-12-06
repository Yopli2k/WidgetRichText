# Idiomas del editor

La interfaz del editor sigue el idioma del usuario de FacturaScripts con los packs de `Langs/`. Si no hay pack, el editor usa el inglés que TinyMCE lleva compilado.

## Cómo es hoy

`WidgetRichtext::findLanguage()` toma `Tools::lang()->getLang()` (por ejemplo `fr_FR`) y busca en `Langs/` el primer archivo que exista de estos tres: el código tal cual (`fr_FR.js`), con guion (`fr-FR.js`) y el código corto (`fr.js`). Así `es.js` sirve a todos los `es_XX` salvo `es_MX`, que tiene `es-MX.js`.

- `va_ES` se cambia a `es_ES`: TinyMCE no publica pack de valenciano y el castellano sirve mejor que el inglés.
- El inglés y el turco no encuentran pack y quedan en el inglés interno.
- Packs incluidos: `ca`, `cs`, `de`, `es`, `es-MX`, `eu`, `fr-FR`, `gl`, `it`, `pl`, `pt-BR`, `pt-PT` y `zh-CN`.
- El nombre del archivo tiene que coincidir con el código de `tinymce.addI18n("<código>", ...)` de dentro del pack, porque es el código que se pasa en la opción `language`.

## Por qué

- Hasta la 2.02 el idioma estaba fijo en español con una URL escrita desde la raíz del dominio, que fallaba en instalaciones en subcarpeta (`ba697fb`, corregido en `8c53a63`).
- TinyMCE 8 renombró los packs con país de guion bajo a guion (`pt_BR` → `pt-BR`); el segundo intento de la búsqueda existe por eso (`239f0bc`). En ese salto se añadió `zh-CN` y se quitó `tr`, que TinyMCE 8 no publica.

## Al cambiarlo

- Los packs no viajan con la librería: al saltar de versión mayor de TinyMCE hay que descargarlos de nuevo y sustituirlos.
- Un pack nuevo se añade copiando el `.js` con su nombre original; no hace falta tocar código.
