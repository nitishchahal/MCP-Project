const Document = require('../shared/Document');
const InvoiceHeader = require('./InvoiceHeader');
const LineItemsTable = require('./LineItemsTable');
const Totals = require('./Totals');
const NoteBox = require('./NoteBox');
const PayBox = require('./PayBox');
const css = require('./invoice.css');

module.exports = function InvoicePage(invoice, businessName, justSent) {
  const stampText = {
    paid: 'PAID',
    overdue: `OVERDUE ${invoice.overdue_days} DAYS`,
    claimed: 'PAYMENT REPORTED',
    void: 'VOID',
    open: 'DUE ' + invoice.due_date,
  }[invoice.display_status];

  return Document({
    title: `${invoice.number} from ${businessName}`,
    css,
    body: `
<article class="card invoice">
  ${InvoiceHeader({ invoice, businessName, stampText })}
  ${LineItemsTable({ items: invoice.items, currency: invoice.currency })}
  ${Totals({ invoice })}
  ${NoteBox({ title: 'How to pay', text: invoice.pay_instructions })}
  ${NoteBox({ text: invoice.notes })}
</article>
${PayBox({ invoice, businessName, justSent })}`,
  });
};
