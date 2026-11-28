const { Stamp } = require('../components');

module.exports = function InvoicePreview() {
  return `
<div class="card preview" aria-hidden="true">
  ${Stamp({ status: 'overdue', text: 'OVERDUE 6 DAYS' })}
  <h3>INV-0007</h3>
  <div style="color:var(--muted)">Brightside Dental</div>
  <table>
    <tr><td>Brand refresh, 3 days</td><td>$2,400.00</td></tr>
    <tr><td>Social templates</td><td>$600.00</td></tr>
    <tr><td><b>Total due</b></td><td><b>$3,000.00</b></td></tr>
  </table>
</div>`;
};
