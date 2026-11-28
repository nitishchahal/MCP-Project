// End-to-end test using an MCP client.
const { Client } = require('@modelcontextprotocol/sdk/client/index.js');
const { StreamableHTTPClientTransport } = require('@modelcontextprotocol/sdk/client/streamableHttp.js');
const BASE = process.env.BASE || 'http://localhost:3000';
const assert = require('assert');
(async () => {
  const ws = await (await fetch(BASE + '/api/workspaces', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Test studio' }) })).json();
  const c = new Client({ name: 'test', version: '1' });
  await c.connect(new StreamableHTTPClientTransport(new URL(ws.mcp)));
  const tools = (await c.listTools()).tools.map((t) => t.name);
  console.log('tools:', tools.join(', '));
  const call = async (name, args) => JSON.parse((await c.callTool({ name, arguments: args })).content[0].text);

  const a = await call('create_invoice', { client_name: 'Brightside Dental', client_email: 'a@b.com', items: [{ description: 'Design', qty: 3, unit_price: 800 }], tax_rate: 10, due_date: '2020-01-01' });
  assert.equal(a.total, 2640); assert.equal(a.status, 'overdue'); assert(a.overdue_days > 1000);
  const b = await call('create_invoice', { client_name: 'Acme', items: [{ description: 'Consulting', qty: 5, unit_price: 120 }], currency: 'inr' });
  assert.equal(b.status, 'open'); assert.equal(b.currency, 'INR');

  // public page + view tracking
  const html = await (await fetch(a.client_link)).text();
  assert(html.includes('OVERDUE') && html.includes('Brightside Dental'));
  // client says paid
  await fetch(b.client_link.replace('/i/', '/i/') + '/paid', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'reference=UTR123', redirect: 'manual' });
  const got = await call('get_invoice', { id: a.id });
  assert.equal(got.views, 1);
  assert.equal((await call('get_invoice', { id: b.id })).status, 'claimed');

  // human edit through the dashboard API, then Claude sees it
  const edit = await (await fetch(`${BASE}/api/w/${ws.token}/invoices/${a.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ due_date: '2099-01-01', items: [{ description: 'Design (edited)', qty: 1, unit_price: 100 }] }) })).json();
  assert.equal(edit.display_status, 'open'); assert.equal(edit.total, 110);
  const upd = await call('update_invoice', { id: a.id, notes: 'Thanks!' });
  assert.equal(upd.items[0].description, 'Design (edited)');

  assert.equal((await call('set_invoice_status', { id: a.id, status: 'paid' })).status, 'paid');
  const who = await call('who_owes_me', {});
  assert.equal(who.unpaid.length, 1);
  console.log('totals:', JSON.stringify(who.totals_by_currency));

  // wrong token is rejected; dashboard renders
  assert.equal((await fetch(BASE + '/mcp/nope', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status, 404);
  assert.equal((await fetch(ws.dashboard)).status, 200);
  assert.equal((await fetch(BASE + '/')).status, 200);
  console.log('ALL TESTS PASSED');
  process.exit(0);
})().catch((e) => { console.error('FAIL', e); process.exit(1); });
