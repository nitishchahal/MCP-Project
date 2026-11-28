const crypto = require('crypto');

const now = () => new Date().toISOString();
const today = () => new Date().toISOString().slice(0, 10);
const randomId = (bytes) => crypto.randomBytes(bytes).toString('base64url');
const round = (n) => Math.round(n * 100) / 100;
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

module.exports = { now, today, randomId, round, daysBetween };
