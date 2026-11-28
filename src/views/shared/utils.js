// Helpers shared by every view.
// escapeHtml and formatMoney are plain function declarations so they can also
// be serialised into the browser scripts (see DashboardPage.js).

function escapeHtml(value) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => map[c]);
}

function formatMoney(amount, currency) {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
  } catch (e) {
    return currency + ' ' + Number(amount).toFixed(2);
  }
}

const STATUS_LABELS = {
  open: 'Sent',
  claimed: 'Client says paid',
  paid: 'Paid',
  overdue: 'Overdue',
  void: 'Void',
};

module.exports = {
  escapeHtml,
  formatMoney,
  STATUS_LABELS,
  esc: escapeHtml,
  money: formatMoney,
};
