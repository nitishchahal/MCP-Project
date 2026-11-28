# mcp_project: Project Overview

**Claude writes the invoice. MCP_Project hosts it, tracks it and chases it. No AI inside.**

## Live links

| What | Link |
|---|---|
| Live app | https://mcp-project-tzhn.onrender.com/ |
| Demo dashboard | https://mcp-project-tzhn.onrender.com/w/demo-reviewer-4f9c2a71b8e3d605 |
| MCP link (add to Claude) | https://mcp-project-tzhn.onrender.com/mcp/demo-reviewer-4f9c2a71b8e3d605 |
| Video | _paste your video link here_ |

The demo links work only if the `DEMO_TOKEN` environment variable on Render is still `demo-reviewer-4f9c2a71b8e3d605`. If you changed it, replace the token in both links. On the free Render plan the app sleeps when idle, so open the live app once before sharing it.

## The idea

Freelancers and small agencies bill clients by hand and then forget to chase late payments. MCP_Project lets them tell Claude who to bill in plain English. Claude creates the invoice in MCP_Project through MCP (Model Context Protocol). MCP_Project then does what a chat cannot do on its own: it keeps the invoice live on the internet and keeps working after the chat ends.

## Why people need MCP_Project and not just Claude

- **A live link:** every invoice gets a public page the client can open. In a chat, an invoice is only text.
- **Open tracking:** MCP_Project records each time the client opens the invoice.
- **Automatic overdue status:** an invoice is flagged overdue once its due date passes, with the number of days.
- **Client confirmation:** the client can press "I've paid this" and add a payment reference. The owner then confirms it.
- **Human editing:** the owner can change any line, date, tax rate or note in the dashboard.
- **Memory:** next week the owner can ask Claude "who owes me money?" and Claude reads the current state from MCP_Project to draft reminders.

## How it works

```
Customer's own Claude plan (does all the thinking and writing)
        |
        |  MCP over HTTPS: POST /mcp/<workspace-token>
        v
MCP_Project server (Node.js + Express, no AI)  <-->  SQLite database
        |                          |
Dashboard  /w/<token>        Client page  /i/<id>
(owner edits, live refresh)  (view tracking, overdue stamp, "I've paid")
```

**Claude does:** understanding the request, writing line items and notes, drafting reminder emails. The customer's own Claude plan pays for this.

**MCP_Project does:** saving invoices, serving the client page, tracking opens, calculating totals and overdue status, letting a person edit. MCP_Project pays only for hosting.

## MCP tools

| Tool | What it does |
|---|---|
| `create_invoice` | Creates an invoice and returns the client link |
| `list_invoices` | Lists invoices, filtered by all, open, overdue, paid or void |
| `get_invoice` | Returns one invoice with its view count and activity timeline |
| `update_invoice` | Changes any fields of an invoice |
| `set_invoice_status` | Marks an invoice paid, reopens it or voids it |
| `who_owes_me` | Returns unpaid totals and each unpaid invoice with days overdue |

## How to try it (for reviewers)

1. In claude.ai go to **Settings, Connectors, Add custom connector**.
2. Name it `MCP_Project`, paste the MCP link from the table above and leave authentication empty.
3. Start a new chat and switch the MCP_Project connector on.
4. Type: *Invoice Brightside Dental for 3 days of brand design at $800 a day plus 18% tax, due in 10 days. Payment by bank transfer to HDFC account 1234.*
5. Open the demo dashboard. The invoice appears within a few seconds. Click it, change a line and press **Save changes**.
6. Click **View as client**, then press **I've paid this**.
7. Back in Claude type: *Who owes me money? Draft a reminder for each unpaid invoice.*

## No AI inside

The app makes no calls to any AI model and contains no AI keys. It depends only on express, better-sqlite3, zod and the MCP SDK. The source can be searched for "openai" or "api_key" to confirm.

## Business model

Numbers below are targets, not results.

- **Cost per customer:** a few rows in SQLite plus a little bandwidth. Hosting is roughly $7 a month for everyone, and AI cost is zero.
- **Price:** about $12 a month per workspace, with a free tier of 3 invoices a month.
- **First 100 customers:** hand-onboard people from my own network, post the demo in freelancer communities (Indie Hackers, r/freelance, designer and developer groups), and submit to the Claude connector directory.
- **After 1 year:** scheduled email reminders and online payment links, with paying workspaces in the hundreds.
- **After 3 years:** the system of record for small-business receivables, with accounting integrations and recurring invoices.

## Current limits

- Access is by a secret link in the URL. There are no accounts or passwords yet.
- MCP_Project does not send email itself and does not process payments.
- On the free Render plan the database is cleared on restart and the app sleeps when idle. A paid plan with a disk fixes both.

## Roadmap

- **v1 (now):** invoices, client link, view tracking, overdue status, manual payment confirmation.
- **v2:** scheduled reminder emails (a plain scheduled job, still no AI), payment links, accounts and login.
- **v3:** accounting integrations, recurring invoices, reports across currencies.

## Project structure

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

To change how a page looks, edit its folder under `src/views/`. To change what Claude can do, edit `src/mcp/tools.js`. Invoice rules live in `src/services/invoiceService.js`.

## Submission checklist

- [x] Works from Claude: six MCP tools
- [x] A person can change it: editable dashboard
- [x] Live on the internet: https://mcp-project-tzhn.onrender.com/
- [x] No AI inside
- [ ] Connector tested in claude.ai
- [ ] Video recorded (5 minutes or less)
- [ ] Form submitted with video, live app and MCP link
