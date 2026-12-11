import { themeCss } from "./theme-css.generated";

/**
 * Page chrome for the /html renderers. Colours, radii, fonts and motion all
 * come from the generated token stylesheet (`var(--…)`); nothing here writes
 * a colour literal, so a change in theme.css reaches every page on the next
 * build. The long-form look (`.gui-prose`, callouts, steps) is prose.css,
 * the same file the React `Prose` composition uses.
 */
const pageCss = `
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;min-height:100dvh;background:var(--background);color:var(--foreground);font-family:var(--font-sans);font-size:.875rem;line-height:1.25rem;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-feature-settings:"cv01","ss03"}
h1,h2,h3{margin:0;letter-spacing:-.012em;text-wrap:balance}
h1{letter-spacing:-.022em}
p{margin:0}
::selection{background:color-mix(in oklab,var(--primary) 35%,transparent)}
:focus-visible{outline:2px solid var(--ring);outline-offset:2px;border-radius:calc(var(--radius) - 4px)}
[data-tone]{--gui-tone:var(--muted-foreground)}
[data-tone=info]{--gui-tone:var(--info)}
[data-tone=success]{--gui-tone:var(--success)}
[data-tone=warning]{--gui-tone:var(--warning)}
[data-tone=danger]{--gui-tone:var(--destructive)}
.gui-page{display:flex;min-height:100dvh;flex-direction:column}
.gui-topbar{position:sticky;top:0;z-index:10;background:color-mix(in oklab,var(--background) 86%,transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-bottom:1px solid var(--border-subtle)}
.gui-topbar-in{display:flex;height:3rem;max-width:72rem;align-items:center;justify-content:space-between;gap:1rem;margin:0 auto;padding:0 1rem}
.gui-topbar-in[data-width=narrow]{max-width:48rem}
.gui-brand{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--foreground);font-size:.9375rem;font-weight:600;letter-spacing:-.01em;text-decoration:none}
.gui-nav{display:flex;flex-shrink:0;gap:1rem;font-size:.8125rem}
.gui-nav a{color:var(--muted-foreground);text-decoration:none;transition:color var(--duration-fast) var(--ease-standard)}
.gui-nav a:hover,.gui-nav a[aria-current]{color:var(--foreground)}
.gui-main{width:100%;max-width:72rem;flex:1;margin:0 auto;padding:2rem 1rem 4rem}
.gui-main[data-width=narrow]{max-width:48rem}
.gui-center{display:flex;flex:1;align-items:center;justify-content:center;padding:2rem 1rem}
.gui-footer{width:100%;max-width:72rem;margin:0 auto;padding:1.5rem 1rem 2rem;color:var(--muted-foreground);font-size:.8125rem;line-height:1.25rem}
.gui-footer[data-width=narrow]{max-width:48rem}
.gui-footer nav{display:flex;flex-wrap:wrap;gap:.25rem 1rem;margin-top:.25rem}
.gui-footer a{color:inherit;text-underline-offset:3px}
.gui-footer a:hover{color:var(--foreground)}
@media(min-width:40rem){.gui-topbar-in,.gui-footer{padding-left:1.5rem;padding-right:1.5rem}.gui-main{padding:3rem 1.5rem 5rem}}
.gui-head{display:flex;flex-direction:column;gap:.75rem;min-width:0}
.gui-head h1{font-size:1.5rem;line-height:2rem;font-weight:600;overflow-wrap:anywhere}
.gui-head p{max-width:40rem;color:var(--muted-foreground);font-size:.9375rem;line-height:1.5rem;overflow-wrap:anywhere}
.gui-head-row{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem .75rem}
.gui-meta{display:flex;flex-wrap:wrap;gap:.25rem 1rem;color:var(--muted-foreground);font-size:.8125rem}
.gui-actions{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem .75rem}
.gui-btn{display:inline-flex;min-height:2rem;align-items:center;justify-content:center;gap:.375rem;padding:0 .75rem;border:1px solid transparent;border-radius:var(--radius);background:var(--secondary);color:var(--secondary-foreground);font:inherit;font-weight:500;line-height:1;text-decoration:none;white-space:nowrap;cursor:pointer;transition:background-color var(--duration-fast) var(--ease-standard),border-color var(--duration-fast) var(--ease-standard)}
.gui-btn:hover{background:var(--accent)}
.gui-btn[data-variant=primary]{background:var(--primary);color:var(--primary-foreground)}
.gui-btn[data-variant=primary]:hover{background:color-mix(in oklab,var(--primary) 88%,var(--foreground))}
.gui-btn[data-variant=outline]{background:transparent;border-color:var(--input);color:var(--foreground)}
.gui-btn[data-variant=outline]:hover{background:var(--accent)}
.gui-btn[data-variant=ghost]{background:transparent;color:var(--muted-foreground)}
.gui-btn[data-variant=ghost]:hover{background:var(--accent);color:var(--foreground)}
.gui-btn[data-size=sm]{min-height:1.75rem;padding:0 .5rem;font-size:.8125rem}
.gui-link{color:var(--muted-foreground);font-weight:500;text-underline-offset:4px}
.gui-link:hover{color:var(--foreground)}
@media(pointer:coarse){.gui-btn{min-height:2.75rem}.gui-btn[data-size=sm]{min-height:2.25rem}}
.gui-badge{display:inline-flex;max-width:100%;align-items:center;gap:.375rem;padding:.125rem .5rem;border:1px solid color-mix(in oklab,var(--gui-tone) 20%,transparent);border-radius:999px;background:color-mix(in oklab,var(--gui-tone) 10%,transparent);color:color-mix(in oklab,var(--gui-tone) 80%,var(--foreground));font-size:.75rem;font-weight:500;line-height:1rem;white-space:nowrap}
.gui-badge [data-slot=label]{overflow:hidden;text-overflow:ellipsis}
.gui-dot{width:.375rem;height:.375rem;flex-shrink:0;border-radius:999px;background:var(--gui-tone)}
.gui-status-detail{color:var(--muted-foreground);font-size:.8125rem}
.gui-status-detail[hidden]{display:none}
.gui-code{display:flex;margin:0 0 1rem;min-width:0;flex-direction:column;overflow:hidden;border:1px solid var(--border);border-radius:var(--radius);background:var(--muted)}
.gui-code-head{display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:.25rem .25rem .25rem .75rem;border-bottom:1px solid var(--border)}
.gui-code-head span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--muted-foreground);font-size:.75rem;font-weight:500}
.gui-code pre{margin:0;max-height:20rem;min-width:0;overflow:auto;padding:.75rem 1rem;border:0;border-radius:0;background:none;color:var(--foreground);font-family:var(--font-mono);font-size:.8125rem;line-height:1.6;white-space:pre;tab-size:2}
.gui-code[data-bare]{flex-direction:row;align-items:center;gap:.5rem;padding-right:.25rem}
.gui-code[data-bare] pre{flex:1;padding:.625rem 0 .625rem 1rem}
.gui-code[data-wrap] pre{white-space:pre-wrap;overflow-wrap:anywhere}
.gui-card{min-width:0;padding:1rem;border:1px solid var(--border);border-radius:var(--radius);background:var(--card);box-shadow:var(--shadow-raised)}
.gui-prose .gui-code{margin:0 0 1rem}
.gui-docs{display:grid;grid-template-areas:"toc" "content";gap:2rem;margin-top:2.5rem}
.gui-docs-content{grid-area:content;min-width:0}
.gui-toc{grid-area:toc;min-width:0;font-size:.8125rem;line-height:1.25rem}
.gui-toc p{margin:0 0 .5rem;color:var(--faint);font-size:.75rem;font-weight:500}
.gui-toc ol{display:grid;gap:.25rem;margin:0;padding:0;list-style:none}
.gui-toc a{display:block;padding:.125rem 0;color:var(--muted-foreground);text-decoration:none;transition:color var(--duration-fast) var(--ease-standard)}
.gui-toc a:hover{color:var(--foreground)}
.gui-toc [data-level="3"] a{padding-left:.75rem}
@media(min-width:64rem){.gui-docs{grid-template-areas:"content toc";grid-template-columns:minmax(0,44rem) 13rem;justify-content:space-between}.gui-toc nav{position:sticky;top:5rem}}
.gui-pager{display:grid;gap:.75rem;margin-top:3rem}
.gui-pager a{display:flex;min-width:0;flex-direction:column;gap:.125rem;padding:.75rem 1rem;border:1px solid var(--border);border-radius:var(--radius);color:var(--foreground);text-decoration:none;transition:background-color var(--duration-fast) var(--ease-standard)}
.gui-pager a:hover{background:var(--muted)}
.gui-pager small{color:var(--muted-foreground);font-size:.75rem}
.gui-pager strong{overflow-wrap:anywhere;font-weight:500}
.gui-pager [data-dir=next]{text-align:right}
@media(min-width:40rem){.gui-pager{grid-template-columns:1fr 1fr}.gui-pager [data-dir=next]{grid-column:2}}
.gui-hero{display:flex;max-width:40rem;flex-direction:column;align-items:flex-start;gap:1.25rem;padding:1.5rem 0 2.5rem}
.gui-hero h1{font-size:2rem;line-height:2.25rem;font-weight:600;letter-spacing:-.03em;overflow-wrap:anywhere}
.gui-hero p{color:var(--muted-foreground);font-size:1rem;line-height:1.625rem;overflow-wrap:anywhere}
.gui-hero .gui-code{width:100%;margin:0}
@media(min-width:40rem){.gui-hero{padding-top:3rem}.gui-hero h1{font-size:2.5rem;line-height:2.75rem}}
.gui-section{margin-top:2.5rem}
.gui-section>h2{margin-bottom:.75rem;font-size:1.125rem;line-height:1.75rem;font-weight:600;letter-spacing:-.014em}
.gui-section>p{max-width:40rem;margin-bottom:1rem;color:var(--muted-foreground);font-size:.9375rem;line-height:1.5rem}
.gui-grid{display:grid;gap:.75rem;grid-template-columns:repeat(auto-fill,minmax(16rem,1fr));margin:1rem 0 0;padding:0;list-style:none}
.gui-item{position:relative;display:flex;min-width:0;flex-direction:column;gap:.25rem;padding:1rem;border:1px solid var(--border);border-radius:var(--radius);background:var(--card)}
.gui-item h3{font-size:.875rem;line-height:1.25rem;font-weight:600;overflow-wrap:anywhere}
.gui-item p{color:var(--muted-foreground);font-size:.8125rem;line-height:1.25rem;overflow-wrap:anywhere}
.gui-item a{color:inherit;text-decoration:none}
.gui-item a::after{content:"";position:absolute;inset:0;border-radius:var(--radius)}
.gui-item:has(a):hover{background:var(--muted)}
.gui-rows{display:grid;margin:0;padding:0;list-style:none}
.gui-row{display:flex;min-width:0;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem .75rem;padding:.75rem 1rem}
.gui-row+.gui-row{border-top:1px solid var(--border-subtle)}
.gui-row-text{display:flex;min-width:0;flex:1 1 12rem;flex-direction:column;gap:.125rem}
.gui-row-text strong{overflow-wrap:anywhere;font-weight:500}
.gui-row-text span{overflow-wrap:anywhere;color:var(--muted-foreground);font-size:.8125rem}
.gui-row-end{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem}
.gui-stack{display:grid;gap:1.5rem;margin-top:2rem}
.gui-card[data-flush]{padding:0}
.gui-faq{display:grid;gap:1rem;margin:0}
.gui-faq div{display:grid;gap:.125rem}
.gui-faq dt{font-weight:500}
.gui-faq dd{margin:0;color:var(--muted-foreground);font-size:.8125rem;line-height:1.25rem}
.gui-notice{margin-bottom:1.5rem}
.gui-dialog{width:100%;max-width:26rem}
.gui-dialog-card{padding:1.5rem}
.gui-dialog-card[data-wide]{max-width:30rem}
.gui-dialog header{display:flex;flex-direction:column;gap:.25rem;margin-bottom:1.25rem}
.gui-dialog h1{font-size:1.25rem;line-height:1.75rem;font-weight:600;overflow-wrap:anywhere}
.gui-dialog header p{color:var(--muted-foreground);overflow-wrap:anywhere}
.gui-logo{margin-bottom:.5rem;border-radius:calc(var(--radius) - 2px)}
.gui-facts{display:grid;gap:.75rem;margin:0 0 1.25rem}
.gui-facts div{display:grid;gap:.125rem;min-width:0}
.gui-facts dt{color:var(--muted-foreground);font-size:.75rem;font-weight:500}
.gui-facts dd{margin:0;overflow-wrap:anywhere}
.gui-facts [data-mono]{font-family:var(--font-mono);font-size:.8125rem}
.gui-grants{display:grid;gap:.375rem;margin:0;padding:0;list-style:none}
.gui-grants li{position:relative;padding-left:1.375rem;overflow-wrap:anywhere}
.gui-grants li::before{content:"";position:absolute;left:.25rem;top:.375rem;width:.4375rem;height:.25rem;border-left:1.5px solid var(--success);border-bottom:1.5px solid var(--success);transform:rotate(-45deg)}
.gui-grants small{display:block;color:var(--muted-foreground);font-size:.8125rem}
.gui-field{display:grid;gap:.375rem;margin-bottom:1.25rem}
.gui-field label{font-weight:500}
.gui-field-row{display:flex;gap:.5rem}
.gui-input{width:100%;min-width:0;min-height:2rem;padding:0 .625rem;border:1px solid var(--input);border-radius:var(--radius);background:var(--background);color:var(--foreground);font:inherit}
.gui-input[data-mono]{font-family:var(--font-mono);font-size:.8125rem}
.gui-input::placeholder{color:var(--faint)}
.gui-input:focus-visible{outline:2px solid var(--ring);outline-offset:0;border-color:transparent}
.gui-hint{color:var(--muted-foreground);font-size:.8125rem}
@media(pointer:coarse){.gui-input{min-height:2.75rem;font-size:1rem}}
.gui-buttons{display:grid;grid-template-columns:1fr 1fr;gap:.5rem}
.gui-buttons .gui-btn{width:100%}
.gui-message{display:flex;flex-direction:column;align-items:center;gap:1rem;width:100%;max-width:24rem}
.gui-message .gui-card{width:100%;padding:1.5rem;text-align:center}
.gui-message h1{margin-bottom:.25rem;font-size:1.5rem;line-height:2rem;font-weight:600;overflow-wrap:anywhere}
.gui-message .gui-body{color:var(--muted-foreground);overflow-wrap:anywhere}
.gui-message .gui-body p{margin:.5rem 0 0}
.gui-message .gui-body strong{color:var(--foreground);font-weight:500}
.gui-message .gui-body a{color:var(--foreground);font-weight:500;text-underline-offset:4px}
.gui-message .gui-body code{padding:.0625rem .25rem;border-radius:calc(var(--radius) - 4px);background:var(--muted);font-family:var(--font-mono);font-size:.8125rem}
.gui-message .gui-body ul{margin:.75rem 0 0;padding-left:1.25rem;text-align:left}
.gui-message .gui-actions{justify-content:center;margin-top:1.25rem}
.gui-icon{display:flex;width:2.25rem;height:2.25rem;align-items:center;justify-content:center;margin:0 auto .75rem;border-radius:999px;background:color-mix(in oklab,var(--gui-tone) 12%,transparent);color:var(--gui-tone)}
.gui-icon svg{width:1.25rem;height:1.25rem}
.gui-brand-above{font-size:.9375rem;font-weight:600;letter-spacing:-.01em}
`.trim();

/** Token stylesheet + long-form look + page chrome: one string, no literals. */
export const htmlCss = `${themeCss}\n${pageCss}`;
