const { esc } = require('../shared/utils');

module.exports = function Button({ label, id = '', variant = '', size = '', type = 'button', href = '', attrs = '' }) {
  const cls = ['btn', variant && `btn--${variant}`, size && `btn--${size}`].filter(Boolean).join(' ');
  const idAttr = id ? ` id="${esc(id)}"` : '';
  return href
    ? `<a class="${cls}"${idAttr} href="${esc(href)}" ${attrs}>${esc(label)}</a>`
    : `<button class="${cls}"${idAttr} type="${type}" ${attrs}>${esc(label)}</button>`;
};
