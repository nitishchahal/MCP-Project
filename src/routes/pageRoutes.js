// Pages: landing, health check, owner dashboard.
const express = require('express');
const views = require('../views');
const { getWorkspace } = require('../services/workspaceService');
const { baseUrl } = require('../utils/url');

const router = express.Router();

router.get('/', (req, res) => res.send(views.landing()));
router.get('/healthz', (req, res) => res.json({ ok: true }));

router.get('/w/:token', (req, res) => {
  const workspace = getWorkspace(req.params.token);
  if (!workspace) return res.status(404).send(views.notFound());
  res.send(views.dashboard(workspace, baseUrl(req)));
});

module.exports = router;
