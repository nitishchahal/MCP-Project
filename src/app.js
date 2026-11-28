// Assembles the Express app. server.js starts it.
const express = require('express');
const pageRoutes = require('./routes/pageRoutes');
const apiRoutes = require('./routes/apiRoutes');
const clientRoutes = require('./routes/clientRoutes');
const mcpRoutes = require('./mcp/mcpRoutes');

const app = express();
app.set('trust proxy', true);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false }));

app.use('/', pageRoutes);
app.use('/api', apiRoutes);
app.use('/i', clientRoutes);
app.use('/mcp', mcpRoutes);

module.exports = app;
