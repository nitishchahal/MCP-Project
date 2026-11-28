const { esc } = require('../shared/utils');
const { Brand, Button } = require('../components');

module.exports = function DashboardHeader({ workspaceName }) {
  return `
<header class="topbar">
  <div class="topbar__title">${Brand()}<span class="topbar__ws">${esc(workspaceName)}</span></div>
  ${Button({ label: 'Connect Claude', id: 'toggle-connect', variant: 'ghost', size: 'sm' })}
</header>`;
};
