const { esc } = require('../shared/utils');
const { Button } = require('../components');

module.exports = function PayBox({ invoice, businessName, justSent }) {
  const thanks = justSent
    ? `<p class="thanks">Thanks. ${esc(businessName)} has been told you've paid and will confirm it.</p>`
    : '';
  const form = invoice.status === 'open'
    ? `<form method="post" action="/i/${esc(invoice.public_id)}/paid">
         <input class="input" name="reference" placeholder="Payment reference (optional)" aria-label="Payment reference">
         ${Button({ label: "I've paid this", type: 'submit' })}
       </form>`
    : '';
  return `
<div class="client-actions">
  ${thanks}${form}
  <p>${Button({ label: 'Print or save as PDF', variant: 'ghost', size: 'sm', attrs: 'onclick="window.print()"' })}</p>
</div>`;
};
