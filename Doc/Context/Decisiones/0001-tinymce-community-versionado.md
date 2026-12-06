# 0001. TinyMCE community por npm y versionado en el repositorio

- Fecha: 2024-09-16
- Commits: `fa4298a`, `0eabed7`, `99c8c17`
- Estado: vigente

## Contexto

El plugin necesita la librería TinyMCE en el servidor, y los plugins de FacturaScripts se instalan descomprimiendo un zip, sin ejecutar gestores de paquetes.

## Decisión

La librería se instala con npm (`package.json`, hoy `tinymce ^8`) y `node_modules/tinymce` se versiona en el repositorio con las reglas `/node_modules/*` y `!/node_modules/tinymce/` del `.gitignore`. Se carga desde `Plugins/WidgetRichText/node_modules/tinymce/tinymce.min.js` y declara la edición community con `license_key: 'gpl'`.

## Alternativas

Composer (`tinymce/tinymce ^7.3` en `composer.json` y `require` de `vendor/autoload.php` en `Init.php`), sustituido el mismo día por npm.

## Consecuencias

- Actualizar la librería es `npm install` y versionar el resultado.
- No se puede ignorar `node_modules/` entero ([04-puntos-delicados.md](../04-puntos-delicados.md)).
- El README explica la licencia GPL de TinyMCE junto a la LGPL del plugin.
