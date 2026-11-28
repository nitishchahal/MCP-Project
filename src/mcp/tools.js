// MCP server definition: the tools Claude can call.
const { McpServer } = require('@modelcontextprotocol/sdk/server/mcp.js');
const { z } = require('zod');
const invoices = require('../services/invoiceService');

const textResult = (obj) => ({ content: [{ type: 'text', text: JSON.stringify(obj, null, 2) }] });
const notFound = () => ({ isError: true, content: [{ type: 'text', text: 'Invoice not found' }] });

const lineItem = z.object({
  description: z.string(),
  qty: z.number().positive().default(1),
  unit_price: z.number().min(0),
});

function buildMcpServer({ workspace, baseUrl }) {
  const server = new McpServer({ name: 'mcp_project', version: '1.0.0' });

  // Compact shape returned to Claude.
  const slim = (i) => i && {
    id: i.id, number: i.number, client_name: i.client_name, client_email: i.client_email,
    currency: i.currency, items: i.items, tax_rate: i.tax_rate,
    subtotal: i.subtotal, tax: i.tax, total: i.total,
    issue_date: i.issue_date, due_date: i.due_date, status: i.display_status,
    overdue_days: i.overdue_days, views: i.views, last_viewed: i.last_viewed,
    client_claimed_ref: i.claim_ref,
    client_link: `${baseUrl}/i/${i.public_id}`,
    edit_in_dashboard: `${baseUrl}/w/${workspace}`,
  };

  server.tool('create_invoice',
    'Create an invoice and get back a public link the client can open. Use this whenever the user asks to bill someone. Write clear line-item descriptions yourself. Dates are YYYY-MM-DD.',
    {
      client_name: z.string(),
      client_email: z.string().optional(),
      items: z.array(lineItem).min(1),
      currency: z.string().length(3).optional().describe('ISO code, default USD'),
      tax_rate: z.number().min(0).max(100).optional().describe('Percent, e.g. 18 for 18% GST'),
      issue_date: z.string().optional(),
      due_date: z.string().optional(),
      payment_terms_days: z.number().int().min(0).optional().describe('Used if due_date is not given. Default 14'),
      notes: z.string().optional(),
      pay_instructions: z.string().optional().describe('Bank details, UPI id, payment link, etc.'),
    },
    async (args) => textResult(slim(invoices.createInvoice(workspace, args))));

  server.tool('list_invoices',
    'List invoices. filter: all | open (unpaid, includes overdue) | overdue | paid | void.',
    { filter: z.enum(['all', 'open', 'overdue', 'paid', 'void']).default('all') },
    async ({ filter }) => textResult({
      invoices: invoices.listInvoices(workspace, filter).map(slim),
      totals_by_currency: invoices.summary(workspace),
    }));

  server.tool('get_invoice',
    'Get one invoice by id, including view count and activity timeline.',
    { id: z.number().int() },
    async ({ id }) => {
      const invoice = invoices.getInvoice(workspace, id);
      if (!invoice) return notFound();
      return textResult({ ...slim(invoice), activity: invoices.getEvents(id, 20) });
    });

  server.tool('update_invoice',
    'Edit an invoice. Only send the fields that change. If you send items, it replaces all line items.',
    {
      id: z.number().int(),
      client_name: z.string().optional(),
      client_email: z.string().optional(),
      items: z.array(lineItem).optional(),
      currency: z.string().length(3).optional(),
      tax_rate: z.number().min(0).max(100).optional(),
      issue_date: z.string().optional(),
      due_date: z.string().optional(),
      notes: z.string().optional(),
      pay_instructions: z.string().optional(),
    },
    async ({ id, ...changes }) => {
      const invoice = invoices.updateInvoice(workspace, id, changes);
      return invoice ? textResult(slim(invoice)) : notFound();
    });

  server.tool('set_invoice_status',
    'Mark an invoice paid, reopen it, or void it.',
    { id: z.number().int(), status: z.enum(['paid', 'open', 'void']) },
    async ({ id, status }) => {
      const invoice = invoices.setStatus(workspace, id, status);
      return invoice ? textResult(slim(invoice)) : notFound();
    });

  server.tool('who_owes_me',
    'Money overview: outstanding and overdue totals plus each unpaid invoice with days overdue, client email, link and whether the client has opened it. Use this to draft reminder emails.',
    {},
    async () => textResult({
      totals_by_currency: invoices.summary(workspace),
      unpaid: invoices.listInvoices(workspace, 'open').sort((a, b) => b.overdue_days - a.overdue_days).map(slim),
    }));

  return server;
}

module.exports = { buildMcpServer };
