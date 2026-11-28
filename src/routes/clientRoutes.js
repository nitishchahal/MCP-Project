// Public invoice page that clients open from the link.
const express = require('express');
const views = require('../views');
const invoices = require('../services/invoiceService');
const { getWorkspace } = require('../services/workspaceService');

const router = express.Router();

router.get('/:pid', (req, res) => {
  const row = invoices.findByPublicId(req.params.pid);
  if (!row) return res.status(404).send(views.notFound());
  if (!req.query.preview) invoices.recordView(row);
  const workspace = getWorkspace(row.ws);
  res.send(views.publicInvoice(invoices.viewById(row.id), workspace.name, req.query.sent === '1'));
});

router.post('/:pid/paid', (req, res) => {
  const row = invoices.findByPublicId(req.params.pid);
  if (!row) return res.status(404).send(views.notFound());
  invoices.claimPayment(row, req.body.reference);
  res.redirect(`/i/${row.public_id}?sent=1&preview=1`);
});

module.exports = router;
