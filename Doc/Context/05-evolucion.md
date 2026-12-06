# Evolución

Etapas del plugin según su historial git (18 commits, de 2024-09-16 a 2026-12-06).

## Etapas

- **Origen (2024-09, `fa4298a` a `99c8c17`).** Nace con TinyMCE 7.3 por Composer y un `Init.php` copiado de otro plugin (espacio de nombres `ImportedProducts` y `require` de `vendor/autoload.php`). El mismo día cambia Composer por npm (`0eabed7`) y llegan el widget y el JavaScript: una sola llamada a `tinymce.init()` con `selector`, editor completo con barra de menús, tipo y tamaño de letra, imágenes, código y skin según el modo oscuro del sistema, e idioma fijo en español.
- **Limpieza (2024-10 a 2025-12, `07855b7` a `ba697fb`).** Se quitan del `Init.php` el `require` de Composer y de la lista los plugins de TinyMCE que ya no existían en la 7; `FS_ROUTE` pasa a `Tools::config('route')` (`c9d25f1`) y se añade la URL del pack de español (`ba697fb`).
- **Alto fijo (2026-03, `ea5cc03`).** `height: 250` para todos los editores.
- **2.02 (2026-08, `8c53a63`).** Un editor por elemento con alto propio (`rows` y `height` del XMLView), idioma del usuario resuelto en PHP con trece packs, arranque con `addEventListener` y primera carpeta de documentación `Docs/`.
- **2.03 (2026-10, `35a61a8`).** Solo sube `min_version` a 2026.5.
- **2.04 (2026-12, `239f0bc`).** TinyMCE 8.11, packs con guion, `show()` con texto sin formato para listados y exportaciones, `readonly` respetado, `entity_encoding: 'raw'`, sin imágenes pegadas, skin clara fija y editor reducido para notas. En el árbol de trabajo, sin commitear, el ajuste del alto de `rows` de `+ 120` a `+ 80` al quitar la barra de menús.
- **Documentación (2026-12).** La carpeta `Docs/` se conserva como `Docs_old/` y se crea la estructura `Doc/`.

## Partes abandonadas

- Composer como gestor de la librería ([0001](Decisiones/0001-tinymce-community-versionado.md)).
- El selector único para todos los editores ([0002](Decisiones/0002-un-editor-por-elemento.md)).
- El editor completo de documentos ([0004](Decisiones/0004-editor-reducido-para-notas.md)).
