# 0004. Un editor reducido para notas, no un procesador de textos

- Fecha: 2026-12-06
- Commits: `239f0bc` (y el ajuste del alto, sin commitear)
- Estado: vigente

## Contexto

El editor arrancaba con barra de menús, tipo y tamaño de letra, interlineado, imágenes, vídeo, código, saltos de página y la skin oscura si el sistema estaba en modo oscuro. Las imágenes pegadas se guardaban en base64 dentro del campo.

## Decisión

En `Assets/JS/WidgetRichText.js`:

- Solo los plugins `autolink`, `charmap`, `emoticons`, `fullscreen`, `link`, `lists`, `quickbars` y `table`, sin barra de menús (`menubar: false`) y una única barra de herramientas sin tipo ni tamaño de letra.
- Bloques limitados a párrafo y tres títulos (`block_formats`).
- Sin imágenes: `paste_data_images: false` y `quickbars_insert_toolbar: false`.
- Skin `oxide` siempre.
- `entity_encoding: 'raw'` para guardar los caracteres tal cual.
- El alto de `rows` pasa de `+ 120` a `+ 80` píxeles al quitar la barra de menús.

## Alternativas

El editor completo anterior, con los plugins y la barra de herramientas de TinyMCE casi al completo.

## Consecuencias

- Las notas mantienen el estilo de FacturaScripts y no crecen con imágenes.
- El contenido antiguo con imágenes o código se sigue mostrando, pero no se puede crear.
- Las imágenes van en los archivos adjuntos de FacturaScripts.
