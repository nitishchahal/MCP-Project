const { esc } = require('../shared/utils');

const STEPS = [
  ['1', 'Ask Claude', '“Invoice Brightside Dental 3 days of design at $800, due in 10 days.” Claude uses your MCP_Project connector to create it.'],
  ['2', 'Check and edit', 'The invoice appears in your dashboard within seconds. Change a line, a date or the tax rate and save.'],
  ['3', 'Let it work', 'Send the client link. MCP_Project records every open and flags overdue ones. Ask Claude “who owes me money?” and it drafts the reminders.'],
];

module.exports = function Steps() {
  const cards = STEPS.map(([n, title, text]) =>
    `<div class="card step"><div class="step__num">Step ${n}</div><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`).join('');
  return `<section class="steps">${cards}</section>`;
};
