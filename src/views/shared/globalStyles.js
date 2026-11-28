// Reset and styles for the shared components (buttons, fields, stamp, card).
const { TOKENS, tokensToCss } = require('./tokens');

module.exports = `
:root{${tokensToCss(TOKENS.light)};--radius:8px;--display:'Bricolage Grotesque','Source Sans 3',system-ui,sans-serif}
@media (prefers-color-scheme:dark){:root{${tokensToCss(TOKENS.dark)}}}

*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 'Source Sans 3',system-ui,sans-serif}
h1,h2,h3{font-family:var(--display);line-height:1.1;margin:0;letter-spacing:-.02em}
a{color:inherit}
button,input,textarea,select{font:inherit;color:inherit}
:focus-visible{outline:3px solid var(--focus);outline-offset:2px}

/* Button */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.4rem;background:var(--brand);color:var(--on-brand);border:1.5px solid var(--brand);border-radius:var(--radius);padding:.6rem 1.05rem;cursor:pointer;font-weight:600;text-decoration:none;transition:opacity .15s}
.btn:hover{opacity:.88}
.btn--ghost{background:transparent;color:var(--ink);border-color:var(--ink)}
.btn--danger{background:transparent;color:var(--red);border-color:var(--red)}
.btn--sm{padding:.35rem .75rem;font-size:.9rem}

/* Form field */
.field label{display:block;font-size:.88rem;color:var(--muted);margin-bottom:.25rem}
.field input,.field textarea,.field select,.input{width:100%;background:var(--surface);border:1.5px solid var(--line);border-radius:var(--radius);padding:.55rem .7rem}
.field input:focus,.field textarea:focus,.input:focus{border-color:var(--focus)}

/* Brand */
.brand{display:inline-flex;align-items:center;gap:.55rem;font:800 1.25rem var(--display);letter-spacing:-.02em;text-decoration:none}
.brand__mark{width:28px;height:28px;border-radius:7px;background:var(--brand);color:var(--on-brand);display:grid;place-items:center;font-size:.95rem}

/* Stamp + status colours */
.stamp{display:inline-block;font:800 1.35rem var(--display);padding:.1rem .7rem;border:4px solid currentColor;border-radius:8px;transform:rotate(-5deg);letter-spacing:.04em;white-space:nowrap}
.s-paid{color:var(--green)}.s-overdue{color:var(--red)}.s-open{color:var(--blue)}.s-claimed{color:var(--amber)}.s-void{color:var(--muted)}
.badge{font-weight:700;font-size:.82rem}

/* Card */
.card{background:var(--surface);border:1px solid var(--line);border-radius:12px}

@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
