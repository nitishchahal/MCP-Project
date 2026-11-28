const { Button } = require('../components');
const InvoicePreview = require('./InvoicePreview');

module.exports = function Hero() {
  return `
<section class="hero">
  <div>
    <h1>Tell Claude who to bill. MCP_Project gets it paid.</h1>
    <p>Claude writes the invoice from a plain sentence. MCP_Project gives your client a link, tracks whether they opened it, flags it the day it goes overdue, and lets you fix anything by hand.</p>
    <div class="hero__form">
      <input class="input" id="workspace-name" placeholder="Your business name" aria-label="Your business name">
      ${Button({ label: 'Create workspace', id: 'create-workspace' })}
    </div>
    <div class="card result" id="workspace-result" role="status"></div>
  </div>
  ${InvoicePreview()}
</section>`;
};
