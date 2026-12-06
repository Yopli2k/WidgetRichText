El idioma de la interfaz del editor lo decide el widget en PHP, a partir del idioma del usuario de FacturaScripts y de los packs que hay en la carpeta `Langs/` del plugin. Si no encuentra pack, el editor usa el inglés que TinyMCE lleva compilado.

## 🧭 Cómo se elige el idioma

Se toma el idioma activo del usuario, por ejemplo `es_ES` o `fr_FR`, y se busca su pack en la carpeta `Langs/` del plugin: primero con el código completo tal cual (`fr_FR.js`), después con el código completo escrito con guion (`fr-FR.js`), que es como nombra TinyMCE 8 sus packs, y por último con el código corto (`fr.js`). Se usa el primero que exista.

Esa búsqueda escalonada es la que hace que un solo archivo cubra varias variantes: `ca_ES` se sirve con `ca.js`, `de_DE` con `de.js` y cualquier `es_XX` con `es.js`, mientras que los idiomas cuyo pack sí lleva país, como `fr_FR`, `pt_BR`, `es_MX` o `zh_CN`, encajan por el código completo con guion (`fr-FR.js`, `pt-BR.js`, `es-MX.js`, `zh-CN.js`). Un usuario en inglés no encuentra ni `en_EN.js` ni `en.js`, y acaba correctamente en el inglés interno de TinyMCE. Lo mismo le pasa al turco, que no tiene pack incluido.

## ⬆️ Al actualizar TinyMCE

Los packs van por su cuenta y no se actualizan con la librería, así que al saltar a una versión mayor de TinyMCE hay que volver a descargarlos todos y sustituirlos, o quedarán desfasados respecto a las opciones nuevas del editor.
