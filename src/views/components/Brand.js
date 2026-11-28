const { esc } = require('../shared/utils');

module.exports = function Brand({ href = '/' } = {}) {
  return `<a class="brand" href="${esc(href)}"><span class="brand__mark" aria-hidden="true">N</span>MCP_Project</a>`;
};
