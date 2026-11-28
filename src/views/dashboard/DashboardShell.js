// Empty containers; dashboard.client.js fills them in.
module.exports = function DashboardShell() {
  return `
<div class="stats" id="stats"></div>
<main class="layout">
  <section class="card panel"><div class="panel__title">Invoices</div><div id="invoice-list"></div></section>
  <section class="card panel"><div class="panel__title">Details</div><div id="editor"><div class="empty">Select an invoice to edit it, or ask Claude to create one.</div></div></section>
</main>
<div class="toast" id="toast" role="status"></div>`;
};
