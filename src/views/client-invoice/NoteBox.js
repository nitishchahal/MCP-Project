const { esc } = require('../shared/utils');

module.exports = function NoteBox({ title = '', text }) {
  if (!text) return '';
  return `<div class="note">${title ? `<b>${esc(title)}</b>\n` : ''}${esc(text)}</div>`;
};
