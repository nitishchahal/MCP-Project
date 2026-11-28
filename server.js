const app = require('./src/app');
const { PORT } = require('./src/config');
const { ensureDemoWorkspace } = require('./src/services/workspaceService');

ensureDemoWorkspace();
app.listen(PORT, () => console.log(`mcp_project running on :${PORT}`));
