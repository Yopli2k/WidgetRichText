# 0003. El idioma del editor se resuelve en PHP

- Fecha: 2026-08-08
- Commits: `ba697fb`, `8c53a63`, `239f0bc`
- Estado: vigente

## Contexto

El editor tenía el idioma fijo en español y la URL del pack escrita desde la raíz del dominio (`/Plugins/WidgetRichText/Langs/es.js`), que no se encontraba en instalaciones colgadas de una subcarpeta.

## Decisión

`WidgetRichtext::findLanguage()` busca en `Langs/` el pack del idioma del usuario (código completo, con guion y corto) y `inputHtmlExtraParams()` emite `data-language` y `data-language-url` con `Tools::config('route')`. Sin pack no emite nada y el editor usa su inglés interno. En `239f0bc` se añadió el intento con guion por el nuevo nombre de los packs de TinyMCE 8.

## Consecuencias

- Añadir un idioma es copiar su pack a `Langs/`.
- El JavaScript no sabe nada de rutas ni de idiomas: solo copia los `data-*` a las opciones.
