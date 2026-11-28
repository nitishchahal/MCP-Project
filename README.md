# mcp_project

An invoice app that connects to Claude through MCP. You ask Claude to bill a client, the invoice is saved here, and you can edit it, share a client link, track opens and see overdue invoices.

## Folder structure
```
mcp_project/
├── server.js                      Starts the app
├── package.json, Dockerfile, render.yaml
├── src/
│   ├── app.js                     Builds the Express app
│   ├── config.js                  Environment settings
│   ├── db/index.js                SQLite connection and tables
│   ├── services/
│   │   ├── invoiceService.js      Invoice rules: create, edit, totals, overdue
│   │   └── workspaceService.js    Workspaces and the demo workspace
│   ├── routes/
│   │   ├── pageRoutes.js          Landing page and dashboard
│   │   ├── apiRoutes.js           JSON API for the dashboard
│   │   └── clientRoutes.js        Public invoice page for clients
│   ├── mcp/
│   │   ├── tools.js               The six tools Claude can call
│   │   └── mcpRoutes.js           /mcp/<token> endpoint
│   ├── utils/                     helpers.js, url.js
│   └── views/
│       ├── index.js               Exports every page
│       ├── shared/                utils, tokens (colors), global styles, Document
│       ├── components/            Brand, Button, Stamp
│       ├── landing/               Hero, InvoicePreview, Steps, page, css, browser script
│       ├── dashboard/             Header, ConnectPanel, Shell, page, css, browser script
│       ├── client-invoice/        Header, LineItemsTable, Totals, NoteBox, PayBox, page, css
│       └── NotFoundPage.js
├── tests/e2e.test.js              End-to-end test with a real MCP client
└── docs/                          PROJECT_OVERVIEW.md, PITCH_SCRIPT.md
```

## Run locally
    npm install
    npm start        # http://localhost:3000
    npm test         # needs the server running

## Deploy
Push the folder to GitHub, then on Render choose New > Blueprint and select the repository (settings are in `render.yaml`).
Set `BASE_URL` to your public URL, for example `https://mcp-project-tzhn.onrender.com`.
Database files are stored in `DATA_DIR` (default `./data`). Use a persistent disk if you want invoices to survive restarts.

## Connect to Claude
1. Open the app and click **Create workspace**, or use the demo workspace at `/w/demo-reviewer-4f9c2a71b8e3d605`.
2. In claude.ai go to Settings > Connectors > **Add custom connector**.
3. Paste `https://YOUR-APP/mcp/<your-token>` (demo: `/mcp/demo-reviewer-4f9c2a71b8e3d605`). Leave authentication blank.
4. Start a chat and turn the connector on.
5. Try: "Invoice Brightside Dental 3 days of brand design at $800 a day, 18% GST, due in 10 days."
6. Open the dashboard. The invoice appears within seconds. Edit a line and save.
7. Open the client link in a private window and click "I've paid this". Then ask Claude "Who owes me money?"

## MCP tools
create_invoice, list_invoices, get_invoice, update_invoice, set_invoice_status, who_owes_me

## Notes
The app makes no calls to any AI service and holds no AI keys. Access uses a secret link per workspace. Email sending and payment processing are not included.
