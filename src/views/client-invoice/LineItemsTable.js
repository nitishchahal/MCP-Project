const { esc, money } = require('../shared/utils');

module.exports = function LineItemsTable({ items, currency }) {
  const rows = items.map((i) => `
    <tr>
      <td>${esc(i.description)}</td>
      <td class="num">${i.qty}</td>
      <td class="num">${money(i.unit_price, currency)}</td>
      <td class="num">${money(i.qty * i.unit_price, currency)}</td>
    </tr>`).join('');
  return `
<table class="lines">
  <thead><tr><th>Description</th><th class="num">Qty</th><th class="num">Price</th><th class="num">Amount</th></tr></thead>
  <tbody>${rows}</tbody>
</table>`;
};
