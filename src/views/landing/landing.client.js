// Runs in the browser on the landing page (serialised with toString()).
// Keep it self-contained: it cannot use anything imported in this file.
module.exports = function landingClient() {
  const $ = (s) => document.querySelector(s);

  async function createWorkspace() {
    const res = await fetch('/api/workspaces', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: $('#workspace-name').value }),
    });
    return res.json();
  }

  function showResult(data) {
    const box = $('#workspace-result');
    box.style.display = 'block';
    box.innerHTML =
      '<b>Your workspace is ready.</b> Keep these links private: anyone with them can use your workspace.' +
      '<br><br>Dashboard<code id="r-dash"></code><a class="btn btn--sm" id="r-open">Open dashboard</a>' +
      '<br><br>Claude connector URL<code id="r-mcp"></code>' +
      '<small>In Claude: Settings, Connectors, Add custom connector, then paste this URL.</small>';
    $('#r-dash').textContent = data.dashboard;
    $('#r-open').href = data.dashboard;
    $('#r-mcp').textContent = data.mcp;
  }

  $('#create-workspace').onclick = async () => showResult(await createWorkspace());
};
