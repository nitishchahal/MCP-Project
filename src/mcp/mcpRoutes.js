// HTTP endpoint Claude connects to: /mcp/<workspace-token>
const express = require('express');
const { StreamableHTTPServerTransport } = require('@modelcontextprotocol/sdk/server/streamableHttp.js');
const { buildMcpServer } = require('./tools');
const { getWorkspace } = require('../services/workspaceService');
const { baseUrl } = require('../utils/url');

const router = express.Router();

router.post('/:token', async (req, res) => {
  if (!getWorkspace(req.params.token)) {
    return res.status(404).json({ jsonrpc: '2.0', error: { code: -32001, message: 'Unknown workspace' }, id: null });
  }
  const server = buildMcpServer({ workspace: req.params.token, baseUrl: baseUrl(req) });
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  res.on('close', () => { transport.close(); server.close(); });
  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

const usePost = (req, res) =>
  res.status(405).json({ jsonrpc: '2.0', error: { code: -32000, message: 'Use POST' }, id: null });
router.get('/:token', usePost);
router.delete('/:token', usePost);

module.exports = router;
