const { esc } = require('../shared/utils');
const { Button } = require('../components');

module.exports = function ConnectPanel({ mcpUrl }) {
  return `
<div class="card connect" id="connect-panel" hidden>
  Add this as a custom connector in Claude (Settings, Connectors):
  <code id="mcp-url">${esc(mcpUrl)}</code>
  ${Button({ label: 'Copy', id: 'copy-mcp', variant: 'ghost', size: 'sm' })}
</div>`;
};
