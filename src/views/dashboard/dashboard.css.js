module.exports = `
.topbar{display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.9rem 1.5rem;background:var(--surface);border-bottom:1px solid var(--line);flex-wrap:wrap}
.topbar__title{display:flex;align-items:center;gap:1rem;flex-wrap:wrap}
.topbar__ws{color:var(--muted);font-weight:600}
.connect{margin:1rem 1.5rem 0;padding:.85rem 1rem;font-size:.95rem}
.connect code{word-break:break-all}
.stats{display:flex;gap:1rem;padding:1.25rem 1.5rem 0;flex-wrap:wrap}
.stat{padding:.9rem 1.2rem;min-width:11rem}
.stat b{display:block;font:800 1.6rem var(--display)}
.stat span{color:var(--muted);font-size:.88rem}
.layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:1.25rem;padding:1.25rem 1.5rem 2rem;align-items:start}
.panel{overflow:hidden}
.panel__title{padding:.8rem 1.2rem;font:700 1rem var(--display);border-bottom:1px solid var(--line);color:var(--muted)}
.row{display:grid;grid-template-columns:1fr auto;gap:.1rem 1rem;padding:.85rem 1.2rem;border:0;border-bottom:1px solid var(--line);width:100%;text-align:left;background:none;cursor:pointer}
.row:last-child{border-bottom:0}
.row:hover,.row.is-active{background:var(--bg)}
.row small{color:var(--muted)}
.empty{padding:2rem 1.2rem;color:var(--muted)}
.editor{padding:1.25rem}
.editor__head{display:flex;justify-content:space-between;align-items:center;gap:1rem}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:.85rem;margin:1.1rem 0 .9rem}
.items__head,.item{display:grid;grid-template-columns:1fr 4.6rem 6.2rem 2rem;gap:.4rem;margin-bottom:.4rem}
.items__head{font-size:.82rem;color:var(--muted)}
.item button{background:none;border:0;color:var(--red);cursor:pointer;font-size:1.25rem}
.editor__total{font:800 1.4rem var(--display);margin:1rem 0 0}
.actions{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:1.1rem}
.timeline{margin-top:1.3rem;color:var(--muted);font-size:.9rem;border-top:1px solid var(--line);padding-top:.8rem}
.timeline div{padding:.15rem 0}
.toast{position:fixed;bottom:1.2rem;left:50%;transform:translateX(-50%);background:var(--brand);color:var(--on-brand);padding:.55rem 1.1rem;border-radius:var(--radius);display:none;z-index:10}
@media(max-width:860px){.layout{grid-template-columns:1fr}.form-grid{grid-template-columns:1fr}}
`;
