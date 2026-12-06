# Contenido HTML: guardar y mostrar

El widget guarda HTML en un campo de texto. El plugin no tiene modelos: el escapado lo hace el modelo que usa el widget, y el plugin solo se encarga de mostrarlo en el formulario, los listados y las exportaciones.

## Cómo es hoy

- El modelo que usa el widget aplica `Tools::noHtml()` en su `test()`, como en cualquier campo de texto. En la base de datos queda `&lt;p&gt;hola&lt;/p&gt;`.
- En el formulario, el valor escapado se vuelca dentro del `<textarea>`; el navegador deshace las entidades y TinyMCE arranca sobre `<p>hola</p>`. Al guardar, el navegador envía el HTML y el modelo lo vuelve a escapar.
- Fuera del formulario, quien lo pinte usa `Tools::fixHtml()` (en Twig, `fixHtml(...)|raw`).
- En listados y exportaciones, `WidgetRichtext::show()` decodifica las entidades, cambia por un espacio el final de cada bloque o línea (`<br>`, `</p>`, `</li>`, `</h1>`...), quita las etiquetas, junta los espacios y vuelve a escapar con `Tools::noHtml()`. Lo usan `tableCell()` de `WidgetTextarea` (recorta a 60 caracteres con el texto completo en el `title`) y `plainText()` de `BaseWidget`.
- `entity_encoding: 'raw'` hace que el editor guarde acentos y `ñ` tal cual, no como `&aacute;`; por eso `show()` decodifica dos veces: la del `noHtml()` y la de las entidades que traiga el contenido antiguo.
- Las imágenes no se admiten: `paste_data_images: false` las descarta al pegar y al soltar, y `quickbars_insert_toolbar: false` quita el botón rápido de imagen. No hay plugin `image` cargado.

## Por qué

- El escapado no es opcional: con HTML crudo bastaría un `</textarea>` escrito en el editor para inyectar marcado en la página.
- Hasta la 2.04, `show()` devolvía un icono, que salía como HTML en los CSV, Excel y PDF (`239f0bc`).
- Las imágenes pegadas se incrustaban en base64 dentro del campo, con registros de varios megas, porque el plugin no tiene destino de subida (`239f0bc`).

## Al cambiarlo

- No desescapes el valor antes de que llegue al widget: rompe el recorrido y abre la inyección.
- Si se añade un tipo de bloque al editor, añade su etiqueta de cierre a la expresión de `show()` para que no se peguen las palabras.
- El contenido guardado con versiones anteriores puede traer imágenes en base64, citas o código: se sigue mostrando aunque ya no haya herramienta para crearlo.
