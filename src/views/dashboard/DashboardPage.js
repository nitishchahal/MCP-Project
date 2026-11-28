const Document = require('../shared/Document');
const { escapeHtml, formatMoney, STATUS_LABELS } = require('../shared/utils');
const DashboardHeader = require('./DashboardHeader');
const ConnectPanel = require('./ConnectPanel');
const DashboardShell = require('./DashboardShell');
const css = require('./dashboard.css');
const dashboardClient = require('./dashboard.client');

module.exports = function DashboardPage(workspace, baseUrl) {
  // The browser script needs these helpers, so they are sent along with it.
  const clientScript = `
${escapeHtml.toString()}
${formatMoney.toString()}
const STATUS_LABELS = ${JSON.stringify(STATUS_LABELS)};
(${dashboardClient.toString()})(${JSON.stringify(workspace.token)});`;

  return Document({
    title: `${workspace.name} — MCP_Project`,
    css,
    body: `
${DashboardHeader({ workspaceName: workspace.name })}
${ConnectPanel({ mcpUrl: `${baseUrl}/mcp/${workspace.token}` })}
${DashboardShell()}
<script>${clientScript}</script>`,
  });
};
