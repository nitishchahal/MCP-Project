const Document = require('../shared/Document');
const { Brand } = require('../components');
const Hero = require('./Hero');
const Steps = require('./Steps');
const css = require('./landing.css');
const landingClient = require('./landing.client');

module.exports = function LandingPage() {
  return Document({
    title: 'MCP_Project — invoices Claude writes and chases',
    css,
    body: `
<div class="container">
  <nav class="nav">${Brand()}</nav>
  ${Hero()}
  ${Steps()}
  <footer class="footer">MCP_Project keeps your invoices live, tracked and editable.</footer>
</div>
<script>(${landingClient.toString()})()</script>`,
  });
};
