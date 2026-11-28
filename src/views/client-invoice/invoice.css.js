module.exports = `
.invoice{max-width:760px;margin:2rem auto;padding:2.2rem;position:relative}
.invoice__head{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:flex-start}
.invoice__head h1{font-size:2.1rem}
.invoice__from{color:var(--muted)}
.parties{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:1.6rem;color:var(--muted)}
.parties b{display:block;color:var(--ink)}
.lines{width:100%;border-collapse:collapse;margin:1.6rem 0 .6rem}
.lines th{text-align:left;font-weight:600;color:var(--muted);font-size:.88rem;border-bottom:1.5px solid var(--ink);padding:.45rem 0}
.lines td{padding:.6rem 0;border-bottom:1px solid var(--line);vertical-align:top}
.lines .num{text-align:right;white-space:nowrap}
.totals{margin-left:auto;width:min(18rem,100%)}
.totals div{display:flex;justify-content:space-between;padding:.2rem 0}
.totals .grand{font:800 1.5rem var(--display);border-top:1.5px solid var(--ink);margin-top:.35rem;padding-top:.55rem}
.note{margin-top:1.4rem;padding:1rem;background:var(--bg);border-radius:var(--radius);white-space:pre-wrap}
.client-actions{max-width:760px;margin:1.2rem auto 2.5rem;padding:0 1.25rem}
.client-actions form{display:flex;gap:.6rem;flex-wrap:wrap}
.client-actions .input{flex:1;min-width:12rem}
.thanks{font-weight:700}
@media print{body{background:#fff}.client-actions{display:none}.invoice{border:0;margin:0}}
@media(max-width:560px){.invoice{margin:0;border-left:0;border-right:0;border-radius:0;padding:1.3rem}}
`;
