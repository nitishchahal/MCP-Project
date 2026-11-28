const { BASE_URL } = require('../config');

// Public base URL of this app (env override, otherwise taken from the request).
const baseUrl = (req) => BASE_URL || `${req.protocol}://${req.get('host')}`;

module.exports = { baseUrl };
