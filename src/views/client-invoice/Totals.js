const { money } = require('../shared/utils');

module.exports = function Totals({ invoice }) {
  const tax = invoice.tax_rate
    ? `<div><span>Tax (${invoice.tax_rate}%)</span><span>${money(invoice.tax, invoice.currency)}</span></div>`
    : '';
  return `
<div class="totals">
  <div><span>Subtotal</span><span>${money(invoice.subtotal, invoice.currency)}</span></div>
  ${tax}
  <div class="grand"><span>Total</span><span>${money(invoice.total, invoice.currency)}</span></div>
</div>`;
};
