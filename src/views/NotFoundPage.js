const Document = require('./shared/Document');

module.exports = function NotFoundPage() {
  return Document({
    title: 'Not found',
    body: `
<div style="max-width:30rem;margin:20vh auto;padding:0 1.25rem">
  <h1>That link doesn't lead anywhere</h1>
  <p style="color:var(--muted)">Check you copied the whole link. If you need a new workspace, <a href="/">create one</a>.</p>
</div>`,
  });
};
