const db = require('../db');
const { now, today, randomId, round, daysBetween } = require('../utils/helpers');

/* ---------- internal helpers ---------- */

function normalizeItems(items) {
  return (items || []).map((i) => ({
    description: String(i.description || '').slice(0, 300),
    qty: Number(i.qty) > 0 ? Number(i.qty) : 1,
    unit_price: Number(i.unit_price) >= 0 ? Number(i.unit_price) : 0,
  }));
}

function calculateTotals(inv) {
  const items = typeof inv.items === 'string' ? JSON.parse(inv.items) : inv.items;
  const subtotal = items.reduce((s, i) => s + i.qty * i.unit_price, 0);
  const tax = subtotal * ((inv.tax_rate || 0) / 100);
  return { subtotal: round(subtotal), tax: round(tax), total: round(subtotal + tax) };
}

// Turns a database row into the object the rest of the app uses.
function toView(row) {
  if (!row) return null;
  const unpaid = row.status === 'open' || row.status === 'claimed';
  const overdueDays = unpaid && row.due_date < today() ? daysBetween(row.due_date, today()) : 0;
  return {
    ...row,
    items: JSON.parse(row.items),
    ...calculateTotals(row),
    overdue_days: overdueDays,
    display_status: overdueDays > 0 ? 'overdue' : row.status,
  };
}

function logEvent(invoiceId, type, detail = '') {
  db.prepare('INSERT INTO events(invoice_id,type,detail,at) VALUES (?,?,?,?)').run(invoiceId, type, detail, now());
}

function nextNumber(ws) {
  const n = db.prepare('SELECT COUNT(*) c FROM invoices WHERE ws=?').get(ws).c + 1;
  return 'INV-' + String(n).padStart(4, '0');
}

/* ---------- queries ---------- */

function getInvoice(ws, id) {
  return toView(db.prepare('SELECT * FROM invoices WHERE ws=? AND id=?').get(ws, id));
}

function listInvoices(ws, filter = 'all') {
  const all = db.prepare('SELECT * FROM invoices WHERE ws=? ORDER BY id DESC').all(ws).map(toView);
  if (filter === 'all') return all;
  if (filter === 'open') return all.filter((i) => ['open', 'claimed', 'overdue'].includes(i.display_status));
  return all.filter((i) => i.display_status === filter);
}

function getEvents(invoiceId, limit = 100) {
  return db.prepare('SELECT type,detail,at FROM events WHERE invoice_id=? ORDER BY id DESC LIMIT ?').all(invoiceId, limit);
}

function summary(ws) {
  const byCurrency = {};
  for (const i of listInvoices(ws)) {
    const c = (byCurrency[i.currency] ||= { outstanding: 0, overdue: 0, paid: 0 });
    if (i.display_status === 'paid') c.paid += i.total;
    else if (i.display_status === 'overdue') { c.overdue += i.total; c.outstanding += i.total; }
    else if (i.display_status === 'open' || i.display_status === 'claimed') c.outstanding += i.total;
  }
  for (const c of Object.values(byCurrency)) for (const k in c) c[k] = round(c[k]);
  return byCurrency;
}

/* ---------- commands ---------- */

function createInvoice(ws, d) {
  const issue = d.issue_date || today();
  const due = d.due_date ||
    new Date(Date.parse(issue) + (d.payment_terms_days ?? 14) * 86400000).toISOString().slice(0, 10);
  const info = db.prepare(`INSERT INTO invoices
    (ws,public_id,number,client_name,client_email,currency,items,tax_rate,notes,pay_instructions,issue_date,due_date,created_at,updated_at)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(
    ws, randomId(9), nextNumber(ws), d.client_name, d.client_email || '', (d.currency || 'USD').toUpperCase(),
    JSON.stringify(normalizeItems(d.items)), Number(d.tax_rate) || 0, d.notes || '', d.pay_instructions || '',
    issue, due, now(), now());
  logEvent(info.lastInsertRowid, 'created', 'Created');
  return getInvoice(ws, info.lastInsertRowid);
}

function updateInvoice(ws, id, d) {
  const cur = db.prepare('SELECT * FROM invoices WHERE ws=? AND id=?').get(ws, id);
  if (!cur) return null;
  const f = {
    client_name: d.client_name ?? cur.client_name,
    client_email: d.client_email ?? cur.client_email,
    currency: (d.currency ?? cur.currency).toUpperCase(),
    items: d.items ? JSON.stringify(normalizeItems(d.items)) : cur.items,
    tax_rate: d.tax_rate !== undefined ? Number(d.tax_rate) || 0 : cur.tax_rate,
    notes: d.notes ?? cur.notes,
    pay_instructions: d.pay_instructions ?? cur.pay_instructions,
    issue_date: d.issue_date ?? cur.issue_date,
    due_date: d.due_date ?? cur.due_date,
  };
  db.prepare(`UPDATE invoices SET client_name=?,client_email=?,currency=?,items=?,tax_rate=?,notes=?,pay_instructions=?,issue_date=?,due_date=?,updated_at=? WHERE id=?`)
    .run(f.client_name, f.client_email, f.currency, f.items, f.tax_rate, f.notes, f.pay_instructions, f.issue_date, f.due_date, now(), id);
  logEvent(id, 'edited', 'Edited');
  return getInvoice(ws, id);
}

function setStatus(ws, id, status) {
  if (!['open', 'paid', 'void'].includes(status)) return null;
  if (!db.prepare('SELECT id FROM invoices WHERE ws=? AND id=?').get(ws, id)) return null;
  db.prepare('UPDATE invoices SET status=?, paid_at=?, updated_at=? WHERE id=?')
    .run(status, status === 'paid' ? now() : null, now(), id);
  logEvent(id, 'status', status);
  return getInvoice(ws, id);
}

function deleteInvoice(ws, id) {
  const r = db.prepare('DELETE FROM invoices WHERE ws=? AND id=?').run(ws, id);
  if (r.changes) db.prepare('DELETE FROM events WHERE invoice_id=?').run(id);
  return r.changes > 0;
}

/* ---------- client-facing (public link) ---------- */

const findByPublicId = (publicId) => db.prepare('SELECT * FROM invoices WHERE public_id=?').get(publicId);
const viewById = (id) => toView(db.prepare('SELECT * FROM invoices WHERE id=?').get(id));

function recordView(row) {
  db.prepare('UPDATE invoices SET views=views+1, last_viewed=? WHERE id=?').run(now(), row.id);
  logEvent(row.id, 'viewed', 'Client opened the invoice');
}

function claimPayment(row, reference) {
  if (row.status !== 'open') return;
  const ref = String(reference || '').slice(0, 120);
  db.prepare("UPDATE invoices SET status='claimed', claim_ref=?, updated_at=? WHERE id=?").run(ref, now(), row.id);
  logEvent(row.id, 'claimed', ref ? `Client says paid. Ref: ${ref}` : 'Client says paid');
}

module.exports = {
  getInvoice, listInvoices, getEvents, summary,
  createInvoice, updateInvoice, setStatus, deleteInvoice,
  findByPublicId, viewById, recordView, claimPayment,
};
