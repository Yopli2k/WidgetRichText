# 0002. Un editor por elemento, con alto desde el XMLView

- Fecha: 2026-08-08
- Commits: `ea5cc03`, `8c53a63`
- Estado: vigente

## Contexto

El JavaScript arrancaba todos los editores con una sola llamada `tinymce.init({selector: '.widget-tinymce'})` y un alto fijo de 250 píxeles (`ea5cc03`). Todos los editores de la página compartían alto, y el `rows` del XMLView se ignoraba.

## Decisión

`Assets/JS/WidgetRichText.js` recorre los elementos y llama a `tinymce.init()` con `target` una vez por cada uno. El alto sale de `data-height` (atributo `height` del XMLView, cualquier medida CSS) o de `data-rows` (atributo `rows`), y si no hay ninguno, 250 píxeles. PHP solo emite `data-rows` si el XMLView declaró `rows`.

## Alternativas

La llamada única con `selector`, más corta, que no permite opciones distintas por editor.

## Consecuencias

- Cada editor puede tener su alto y su estado `readonly`.
- Las vistas que ya declaraban `rows` cambiaron de alto en la 2.02.
