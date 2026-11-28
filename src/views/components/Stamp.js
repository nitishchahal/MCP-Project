const { esc } = require('../shared/utils');

module.exports = function Stamp({ status, text }) {
  return `<span class="stamp s-${esc(status)}">${esc(text)}</span>`;
};
