module.exports = `
.container{max-width:1020px;margin:0 auto;padding:0 1.25rem}
.nav{display:flex;justify-content:space-between;align-items:center;padding:1.25rem 0}
.hero{display:grid;grid-template-columns:1.15fr 1fr;gap:3.5rem;align-items:center;padding:3rem 0 2.5rem}
.hero h1{font-size:clamp(2.4rem,6vw,3.9rem)}
.hero p{font-size:1.15rem;color:var(--muted);max-width:34rem;margin:1.1rem 0 0}
.hero__form{display:flex;gap:.6rem;max-width:30rem;margin-top:1.6rem}
.preview{padding:1.5rem;position:relative;box-shadow:8px 8px 0 var(--ink);border:1.5px solid var(--ink);border-radius:6px}
.preview .stamp{position:absolute;right:1rem;top:1rem;font-size:1.05rem}
.preview table{width:100%;border-collapse:collapse;margin-top:1rem;font-size:.95rem}
.preview td{padding:.4rem 0;border-bottom:1px solid var(--line)}.preview td:last-child{text-align:right}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:1.25rem;padding:1.5rem 0 3rem}
.step{padding:1.4rem}
.step__num{font:800 .95rem var(--display);color:var(--muted)}
.step h3{font-size:1.2rem;margin:.3rem 0 .4rem}
.step p{margin:0;color:var(--muted)}
.result{display:none;margin-top:1.2rem;padding:1.2rem}
.result code{display:block;word-break:break-all;background:var(--bg);padding:.65rem;border-radius:6px;margin:.3rem 0 .9rem;font-size:.9rem}
.footer{padding:1.5rem 0 2.5rem;color:var(--muted);font-size:.9rem;border-top:1px solid var(--line)}
@media(max-width:780px){.hero,.steps{grid-template-columns:1fr}.hero__form{flex-direction:column}}
`;
