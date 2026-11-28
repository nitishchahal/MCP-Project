const { esc } = require('../shared/utils');
const { Stamp } = require('../components');

module.exports = function InvoiceHeader({ invoice, businessName, stampText }) {
  return `
<div class="invoice__head">
  <div><h1>${esc(invoice.number)}</h1><div class="invoice__from">from ${esc(businessName)}</div></div>
  ${Stamp({ status: invoice.display_status, text: stampText })}
</div>
<div class="parties">
  <div><b>Billed to</b>${esc(invoice.client_name)}<br>${esc(invoice.client_email)}</div>
  <div><b>Issued ${esc(invoice.issue_date)}</b>Due ${esc(invoice.due_date)}</div>
</div>`;
};
