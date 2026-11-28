// Runs in the browser on the dashboard (serialised with toString()).
// escapeHtml, formatMoney and STATUS_LABELS are injected by DashboardPage.js.
// Keep this function self-contained: it cannot use anything imported here.
module.exports = function dashboardClient(token) {
  const API = '/api/w/' + token;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  /* ---- State ---- */
  const state = { selectedId: null, dirty: false, knownIds: null };

  /* ---- API layer ---- */
  const api = {
    list: () => fetch(API + '/invoices').then((r) => r.json()),
    get: (id) => fetch(API + '/invoices/' + id).then((r) => r.json()),
    save: (id, body) => fetch(API + '/invoices/' + id, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    status: (id, status) => fetch(API + '/invoices/' + id + '/status', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) }),
    remove: (id) => fetch(API + '/invoices/' + id, { method: 'DELETE' }),
  };

  /* ---- UI helpers ---- */
  function toast(message) {
    const t = $('#toast');
    t.textContent = message;
    t.style.display = 'block';
    setTimeout(() => (t.style.display = 'none'), 1800);
  }

  /* ---- Components (return HTML strings) ---- */
  function StatsBar(summary) {
    return Object.entries(summary).map(([cur, v]) =>
      '<div class="card stat"><b>' + formatMoney(v.outstanding, cur) + '</b><span>Outstanding (' + cur + ')</span></div>' +
      '<div class="card stat"><b style="color:var(--red)">' + formatMoney(v.overdue, cur) + '</b><span>Overdue</span></div>' +
      '<div class="card stat"><b style="color:var(--green)">' + formatMoney(v.paid, cur) + '</b><span>Paid</span></div>'
    ).join('');
  }

  function InvoiceRow(i) {
    const days = i.overdue_days ? ' ' + i.overdue_days + 'd' : '';
    const opened = i.views ? 'opened ' + i.views + '×' : 'not opened';
    return '<button class="row' + (state.selectedId === i.id ? ' is-active' : '') + '" data-id="' + i.id + '">' +
      '<span><b>' + escapeHtml(i.number) + '</b> ' + escapeHtml(i.client_name) + '</span>' +
      '<b>' + formatMoney(i.total, i.currency) + '</b>' +
      '<small>Due ' + escapeHtml(i.due_date) + ' · ' + opened + '</small>' +
      '<span class="badge s-' + i.display_status + '">' + STATUS_LABELS[i.display_status] + days + '</span></button>';
  }

  function InvoiceList(invoices) {
    if (!invoices.length) {
      return '<div class="empty">No invoices yet. In Claude, try: “Invoice Acme Ltd for 5 hours of consulting at $120 an hour.”</div>';
    }
    return invoices.map(InvoiceRow).join('');
  }

  function LineItemRow(it) {
    return '<div class="item">' +
      '<input class="input js-desc" aria-label="Description" value="' + escapeHtml(it.description) + '">' +
      '<input class="input js-qty" aria-label="Quantity" type="number" step="any" value="' + it.qty + '">' +
      '<input class="input js-price" aria-label="Unit price" type="number" step="any" value="' + it.unit_price + '">' +
      '<button type="button" class="js-remove" aria-label="Remove line">×</button></div>';
  }

  function Field(id, label, value, type, extra) {
    return '<div class="field"><label for="' + id + '">' + label + '</label><input id="' + id + '" type="' + (type || 'text') + '" value="' + escapeHtml(value) + '" ' + (extra || '') + '></div>';
  }

  function TextArea(id, label, value) {
    return '<div class="field" style="margin-top:.8rem"><label for="' + id + '">' + label + '</label><textarea id="' + id + '" rows="2">' + escapeHtml(value) + '</textarea></div>';
  }

  function Timeline(events) {
    return '<div class="timeline">' + events.map((e) =>
      '<div>' + new Date(e.at).toLocaleString() + ' — ' + escapeHtml(e.detail) + '</div>').join('') + '</div>';
  }

  function Editor(i) {
    const stampText = STATUS_LABELS[i.display_status].toUpperCase() + (i.overdue_days ? ' ' + i.overdue_days + 'D' : '');
    return '<div class="editor">' +
      '<div class="editor__head"><h2>' + escapeHtml(i.number) + '</h2><span class="stamp s-' + i.display_status + '">' + stampText + '</span></div>' +
      '<div class="form-grid">' +
        Field('f-client', 'Client', i.client_name) +
        Field('f-email', 'Client email', i.client_email) +
        Field('f-issue', 'Issue date', i.issue_date, 'date') +
        Field('f-due', 'Due date', i.due_date, 'date') +
        Field('f-cur', 'Currency', i.currency, 'text', 'maxlength="3"') +
        Field('f-tax', 'Tax rate (%)', i.tax_rate, 'number', 'step="0.01"') +
      '</div>' +
      '<div class="items__head"><span>Description</span><span>Qty</span><span>Unit price</span><span></span></div>' +
      '<div id="items">' + i.items.map(LineItemRow).join('') + '</div>' +
      '<button class="btn btn--ghost btn--sm" id="add-line" type="button">Add line</button>' +
      TextArea('f-notes', 'Notes', i.notes) +
      TextArea('f-pay', 'How to pay', i.pay_instructions) +
      '<p class="editor__total" id="editor-total">Total ' + formatMoney(i.total, i.currency) + '</p>' +
      (i.claim_ref ? '<p style="color:var(--amber)">Client reference: ' + escapeHtml(i.claim_ref) + '</p>' : '') +
      '<div class="actions">' +
        '<button class="btn" id="save" type="button">Save changes</button>' +
        '<button class="btn btn--ghost" id="copy-link" type="button">Copy client link</button>' +
        '<a class="btn btn--ghost" target="_blank" rel="noopener" href="' + escapeHtml(i.client_link) + '?preview=1">View as client</a>' +
        (i.status === 'paid'
          ? '<button class="btn btn--ghost" id="mark-open" type="button">Mark unpaid</button>'
          : '<button class="btn btn--ghost" id="mark-paid" type="button">Mark paid</button>') +
        '<button class="btn btn--danger" id="mark-void" type="button">Void</button>' +
        '<button class="btn btn--danger" id="delete" type="button">Delete</button>' +
      '</div>' +
      Timeline(i.events) + '</div>';
  }

  /* ---- Form helpers ---- */
  function collectItems() {
    return $$('.item').map((r) => ({
      description: r.querySelector('.js-desc').value,
      qty: +r.querySelector('.js-qty').value || 1,
      unit_price: +r.querySelector('.js-price').value || 0,
    })).filter((x) => x.description || x.unit_price);
  }

  function collectForm() {
    return {
      client_name: $('#f-client').value, client_email: $('#f-email').value,
      issue_date: $('#f-issue').value, due_date: $('#f-due').value,
      currency: $('#f-cur').value, tax_rate: +$('#f-tax').value || 0,
      notes: $('#f-notes').value, pay_instructions: $('#f-pay').value,
      items: collectItems(),
    };
  }

  function recalcTotal() {
    const subtotal = collectItems().reduce((a, x) => a + x.qty * x.unit_price, 0);
    const total = subtotal * (1 + (+$('#f-tax').value || 0) / 100);
    $('#editor-total').textContent = 'Total ' + formatMoney(total, ($('#f-cur').value || 'USD').toUpperCase());
  }

  /* ---- Actions ---- */
  async function refresh() {
    const data = await api.list();
    $('#stats').innerHTML = StatsBar(data.summary);
    $('#invoice-list').innerHTML = InvoiceList(data.invoices);
    $$('.row').forEach((b) => (b.onclick = () => openInvoice(+b.dataset.id)));

    const ids = data.invoices.map((i) => i.id).join();
    if (state.knownIds !== null && state.knownIds !== ids && data.invoices[0] && !state.dirty) {
      openInvoice(data.invoices[0].id); // a new invoice arrived: show it
    }
    state.knownIds = ids;
  }

  async function openInvoice(id) {
    state.selectedId = id;
    state.dirty = false;
    const invoice = await api.get(id);
    $('#editor').innerHTML = Editor(invoice);
    bindEditor(invoice);
    refresh();
  }

  async function changeStatus(id, status) {
    await api.status(id, status);
    toast('Updated');
    await refresh();
    openInvoice(id);
  }

  async function saveInvoice() {
    const res = await api.save(state.selectedId, collectForm());
    if (res.ok) { toast('Changes saved'); openInvoice(state.selectedId); }
    else toast('Could not save. Check the fields and try again.');
  }

  async function deleteInvoice(invoice) {
    if (!confirm('Delete ' + invoice.number + ' permanently?')) return;
    await api.remove(invoice.id);
    state.selectedId = null;
    $('#editor').innerHTML = '<div class="empty">Deleted.</div>';
    refresh();
  }

  function bindRemoveButtons() {
    $$('.js-remove').forEach((b) => (b.onclick = () => { b.parentElement.remove(); state.dirty = true; recalcTotal(); }));
  }

  function bindEditor(invoice) {
    $('#editor').oninput = () => { state.dirty = true; recalcTotal(); };
    $('#add-line').onclick = () => {
      $('#items').insertAdjacentHTML('beforeend', LineItemRow({ description: '', qty: 1, unit_price: 0 }));
      bindRemoveButtons();
    };
    $('#save').onclick = saveInvoice;
    $('#copy-link').onclick = () => { navigator.clipboard.writeText(invoice.client_link); toast('Link copied'); };
    if ($('#mark-paid')) $('#mark-paid').onclick = () => changeStatus(invoice.id, 'paid');
    if ($('#mark-open')) $('#mark-open').onclick = () => changeStatus(invoice.id, 'open');
    $('#mark-void').onclick = () => changeStatus(invoice.id, 'void');
    $('#delete').onclick = () => deleteInvoice(invoice);
    bindRemoveButtons();
  }

  function bindHeader() {
    $('#toggle-connect').onclick = () => { $('#connect-panel').hidden = !$('#connect-panel').hidden; };
    $('#copy-mcp').onclick = () => { navigator.clipboard.writeText($('#mcp-url').textContent); toast('Copied'); };
  }

  /* ---- Boot ---- */
  bindHeader();
  refresh();
  setInterval(refresh, 4000);
};
