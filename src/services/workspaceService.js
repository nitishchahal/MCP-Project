const db = require('../db');
const { DEMO_TOKEN } = require('../config');
const { now, randomId } = require('../utils/helpers');

function createWorkspace(name) {
  const token = randomId(18);
  db.prepare('INSERT INTO workspaces VALUES (?,?,?)').run(token, name || 'My workspace', now());
  return token;
}

const getWorkspace = (token) => db.prepare('SELECT * FROM workspaces WHERE token=?').get(token);

// Optional ready-made workspace for reviewers (set DEMO_TOKEN).
function ensureDemoWorkspace() {
  if (DEMO_TOKEN && !getWorkspace(DEMO_TOKEN)) {
    db.prepare('INSERT INTO workspaces VALUES (?,?,?)').run(DEMO_TOKEN, 'Demo studio', now());
  }
}

module.exports = { createWorkspace, getWorkspace, ensureDemoWorkspace };
