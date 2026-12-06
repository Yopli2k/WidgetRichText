/**
 * This file is part of WidgetRichText plugin for FacturaScripts.
 * FacturaScripts Copyright (C) 2015-2026 Carlos Garcia Gomez <carlos@facturascripts.com>
 * WidgetRichText Copyright (C) 2024-2024 Jose Antonio Cuello Principal <yopli2000@gmail.com>
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Lesser General Public License as
 * published by the Free Software Foundation, either version 3 of the
 * License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Lesser General Public License for more details.
 *
 * You should have received a copy of the GNU Lesser General Public License
 * along with this program. If not, see <http://www.gnu.org/licenses/>.
 */

'use strict';

/**
 * Height of the editor: data-height wins over data-rows, and 250 px when neither is set.
 *
 * @param {HTMLTextAreaElement} element
 * @returns {string|number}
 */
function widgetRichTextHeight(element) {
    if (element.dataset.height) {
        return element.dataset.height;
    }

    const rows = parseInt(element.dataset.rows, 10);

    // ~24 px per line plus the room taken by the toolbar and the status bar
    return rows > 0 ? (rows * 24) + 80 : 250;
}

/**
 * Main process.
 *  - init tinymce editor, one by one, so each one gets its own height
 *    and follows the readonly state of its own textarea.
 *  - a reduced editor for notes and explanations, not a word processor:
 *    no menu bar, no font family or size, and only the plugins it needs.
 *  - always the light skin, as FacturaScripts has no dark theme.
 *  - no base64 images: pasting or dropping image files is blocked
 *    and the quick insert toolbar (quick image) is disabled.
 */
window.addEventListener('load', function () {
    document.querySelectorAll('.widget-tinymce').forEach(function (element) {
        const options = {
            target: element,
            plugins: 'autolink charmap emoticons fullscreen link lists quickbars table',
            license_key: 'gpl',
            entity_encoding: 'raw',
            promotion: false,
            paste_data_images: false,
            quickbars_insert_toolbar: false,
            quickbars_selection_toolbar: 'bold italic | quicklink h2 h3',
            readonly: element.readOnly,
            height: widgetRichTextHeight(element),
            skin: 'oxide',
            menubar: false,
            block_formats: 'Paragraph=p; Heading 1=h1; Heading 2=h2; Heading 3=h3',
            toolbar: 'undo redo | blocks | bold italic underline strikethrough | forecolor backcolor | align | bullist numlist outdent indent | link table charmap emoticons | removeformat | fullscreen'
        };

        // php solo emite el idioma cuando hay pack para el usuario, si no el editor usa su inglés interno
        if (element.dataset.language) {
            options.language = element.dataset.language;
            options.language_url = element.dataset.languageUrl;
        }

        tinymce.init(options);
    });
});
