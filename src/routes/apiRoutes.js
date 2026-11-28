// JSON API used by the landing page and the dashboard.
const express = require('express');
const { createWorkspace, getWorkspace } = require('../services/workspaceService');
const invoices = require('../services/invoiceService');
const { baseUrl } = require('../utils/url');

const router = express.Router();

const withLink = (req, invoice) => invoice && { ...invoice, client_link: `${baseUrl(req)}/i/${invoice.public_id}` };

router.post('/workspaces', (req, res) => {
  const token = createWorkspace(String(req.body.name || '').slice(0, 80));
  res.json({ token, dashboard: `${baseUrl(req)}/w/${token}`, mcp: `${baseUrl(req)}/mcp/${token}` });
});

/* ---- everything below is scoped to one workspace ---- */
const workspaceApi = express.Router({ mergeParams: true });

workspaceApi.use((req, res, next) =>
  getWorkspace(req.params.token) ? next() : res.status(404).json({ error: 'Unknown workspace' }));

workspaceApi.get('/invoices', (req, res) => {
  const ws = req.params.token;
  res.json({ invoices: invoices.listInvoices(ws).map((i) => withLink(req, i)), summary: invoices.summary(ws) });
});

workspaceApi.get('/invoices/:id', (req, res) => {
  const invoice = withLink(req, invoices.getInvoice(req.params.token, req.params.id));
  if (!invoice) return res.status(404).json({ error: 'Not found' });
  invoice.events = invoices.getEvents(invoice.id);
  res.json(invoice);
});

workspaceApi.post('/invoices', (req, res) => {
  if (!req.body.client_name) return res.status(400).json({ error: 'client_name is required' });
  res.json(withLink(req, invoices.createInvoice(req.params.token, req.body)));
});

workspaceApi.put('/invoices/:id', (req, res) => {
  const invoice = invoices.updateInvoice(req.params.token, req.params.id, req.body);
  invoice ? res.json(withLink(req, invoice)) : res.status(404).json({ error: 'Not found' });
});

workspaceApi.post('/invoices/:id/status', (req, res) => {
  const invoice = invoices.setStatus(req.params.token, req.params.id, req.body.status);
  invoice ? res.json(withLink(req, invoice)) : res.status(400).json({ error: 'Bad request' });
});

workspaceApi.delete('/invoices/:id', (req, res) =>
  invoices.deleteInvoice(req.params.token, req.params.id)
    ? res.json({ ok: true })
    : res.status(404).json({ error: 'Not found' }));

router.use('/w/:token', workspaceApi);

module.exports = router;
