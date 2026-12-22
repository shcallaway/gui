import { hasText } from "../lib/has-text";
import { escapeHtml } from "./escape";
import { type HtmlTone, type HtmlToneInput, normalizeTone } from "./tone";

/**
 * How a rendered page keeps its status badge true. A page rendered at build
 * time (or cached) must never print "pending" as fact, so a page given
 * `live` paints "Checking" in the browser and replaces it with what the
 * server answers right now.
 *
 * The browser GETs `url` (default the server's own `/health`) with
 * `accept: application/json` and reads:
 *
 *   - JSON: the value at `statusField` (default `status`; dotted paths work,
 *     booleans too), its tone from `map` or the built-in words, its label
 *     from `labelField` (default `label`), then `map`, then the humanised
 *     value (`needs_attention` becomes "Needs attention"); the sentence at
 *     `messageField` (default `message`) fills `[data-live-detail]`.
 *   - Any 2xx that is not JSON, or JSON without that field: "Online" (a
 *     connection bound with `liveField` whose field is missing: "Unknown").
 *   - A network error, timeout or non-2xx: "Unreachable" (danger).
 *
 * Built-in tones: ok, healthy, up, ready, connected, operational, active,
 * online, true = success; degraded, pending, syncing, starting,
 * needs_attention, setup_required, warning, partial = warning; error, down,
 * unhealthy, failed, offline, unavailable, false = danger; anything else is
 * neutral. It re-checks every `intervalMs` while the tab is visible.
 */
export interface LiveStatusOptions {
  /** Endpoint to read; same-origin path or absolute URL. Default `/health`. */
  url?: string;
  /** Re-check period in ms while the tab is visible. 0 checks once. Default 30000. */
  intervalMs?: number;
  /** Abort a check after this many ms. Default 8000. */
  timeoutMs?: number;
  /** Path to the status value in the JSON body. Default `status`. */
  statusField?: string;
  /** Path to a display label in the JSON body. Default `label`. */
  labelField?: string;
  /** Path to a one-line explanation in the JSON body. Default `message`. */
  messageField?: string;
  /** Per-value overrides, keyed by the lower-cased status value. */
  map?: Readonly<Record<string, { tone: HtmlToneInput; label?: string }>>;
  /** Label when the endpoint cannot be reached. Default `Unreachable`. */
  unreachableLabel?: string;
  /** Fetch credentials mode. Default `same-origin`. */
  credentials?: "same-origin" | "include" | "omit";
}

/** Server-rendered first paint, for pages rendered per request. */
export interface StatusState {
  tone: HtmlToneInput;
  label: string;
  /** One line under the badge. */
  detail?: string;
}

/** A status badge on a page: a snapshot, a live binding, or both. */
export interface PageStatus {
  /** What the server knew when it rendered this page. Optional. */
  state?: StatusState;
  /** Refresh the badge in the browser. `true` uses every default. */
  live?: LiveStatusOptions | true;
}

/** What a badge says before the browser has answered: honest, never "ok". */
export const UNKNOWN_STATE: StatusState = {
  tone: "neutral",
  label: "Status unknown",
};

export function renderBadge(
  state: { tone: HtmlToneInput; label: string },
  attrs = "",
): string {
  return `<span class="gui-badge" data-tone="${normalizeTone(state.tone)}"${attrs ? ` ${attrs}` : ""}><span class="gui-dot" aria-hidden="true"></span><span data-slot="label">${escapeHtml(state.label)}</span></span>`;
}

/** A live status badge plus the optional detail line it keeps current. */
export function renderStatus(
  status: PageStatus | undefined,
  { field, detail = true }: { field?: string; detail?: boolean } = {},
): string {
  if (!status) return "";
  const state = status.state ?? UNKNOWN_STATE;
  const live =
    status.live !== undefined
      ? ` data-live-status${hasText(field) ? ` data-live-field="${escapeHtml(field)}"` : ""}`
      : "";
  const badge = renderBadge(state, `role="status"${live}`);
  if (!detail) return badge;
  const hasLine = Boolean(state.detail) || status.live !== undefined;
  return `${badge}${hasLine ? `<span class="gui-status-detail" data-live-detail${hasText(state.detail) ? "" : " hidden"}>${escapeHtml(state.detail ?? "")}</span>` : ""}`;
}

/** `<script>` JSON that cannot close its own tag or break a line. */
function jsonForScript(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function resolveLive(live: LiveStatusOptions | true | undefined) {
  if (live === undefined) return null;
  const o: LiveStatusOptions = live === true ? {} : live;
  const map: Record<string, { tone: HtmlTone; label?: string }> = {};
  for (const [key, value] of Object.entries(o.map ?? {})) {
    map[key.toLowerCase()] = {
      tone: normalizeTone(value.tone),
      ...(hasText(value.label) ? { label: value.label } : {}),
    };
  }
  return {
    url: o.url ?? "/health",
    intervalMs: Math.max(0, o.intervalMs ?? 30000),
    timeoutMs: o.timeoutMs ?? 8000,
    statusField: o.statusField ?? "status",
    labelField: o.labelField ?? "label",
    messageField: o.messageField ?? "message",
    map,
    unreachableLabel: o.unreachableLabel ?? "Unreachable",
    credentials: o.credentials ?? "same-origin",
  };
}

export function renderLiveConfig(
  live: LiveStatusOptions | true | undefined,
): string {
  const config = resolveLive(live);
  return config
    ? `<script type="application/json" id="gui-live">${jsonForScript(config)}</script>`
    : "";
}

/**
 * The page script: copy buttons, the show/hide on a secret field and, when a
 * `#gui-live` config is present, the status refresh. No dependencies.
 */
export const PAGE_SCRIPT = `(function(){
var d=document;
d.addEventListener("click",function(e){
var t=e.target.closest&&e.target.closest("[data-copy]");
if(t){var box=t.closest("[data-code]"),pre=box&&box.querySelector("pre");if(!pre)return;
var done=function(){var o=t.textContent;t.textContent="Copied";setTimeout(function(){t.textContent=o},1500)};
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(pre.textContent).then(done,function(){})}
else{var s=getSelection(),r=d.createRange();r.selectNodeContents(pre);s.removeAllRanges();s.addRange(r);try{d.execCommand("copy");done()}catch(_){}}
return}
var v=e.target.closest&&e.target.closest("[data-reveal]");
if(v){var i=d.getElementById(v.getAttribute("data-reveal"));
if(i){var h=i.type==="password";i.type=h?"text":"password";v.textContent=h?"Hide":"Show";v.setAttribute("aria-pressed",h?"true":"false")}}
});
var el=d.getElementById("gui-live");if(!el)return;
var c=JSON.parse(el.textContent),first=true,last=null;
var OK=/^(ok|healthy|up|ready|connected|operational|active|online|true)$/,WARN=/^(degraded|pending|syncing|starting|needs[ _-]?attention|setup[ _-]?required|warning|partial)$/,BAD=/^(error|down|unhealthy|failed|offline|unavailable|false)$/;
function get(o,p){return p.split(".").reduce(function(a,k){return a==null?a:a[k]},o)}
function human(s){s=String(s).replace(/[_-]+/g," ").trim();return s.length<3?s.toUpperCase():s.charAt(0).toUpperCase()+s.slice(1)}
function judge(v){var k=String(v).toLowerCase(),m=c.map[k];if(m)return m;
return{tone:OK.test(k)?"success":WARN.test(k)?"warning":BAD.test(k)?"danger":"neutral"}}
function paint(b,s){b.setAttribute("data-tone",s.tone);var l=b.querySelector('[data-slot="label"]');if(l)l.textContent=s.label}
function detail(t){d.querySelectorAll("[data-live-detail]").forEach(function(n){n.textContent=t||"";n.hidden=!t})}
function all(s){d.querySelectorAll("[data-live-status]").forEach(function(b){paint(b,s)});detail("")}
function apply(json){
var out=null;
d.querySelectorAll("[data-live-status]").forEach(function(b){
var f=b.getAttribute("data-live-field"),raw=json&&typeof json==="object"?get(json,f||c.statusField):json;
var s;if(raw===undefined||raw===null||raw===""){s=f?{tone:"neutral",label:"Unknown"}:{tone:"success",label:"Online"}}
else{var j=judge(raw),own=!f&&json&&typeof json==="object"?get(json,c.labelField):null;s={tone:j.tone,label:own||j.label||human(raw)}}
paint(b,s);if(!f)out=s});
var msg=json&&typeof json==="object"?get(json,c.messageField):null;detail(typeof msg==="string"?msg:"");
return out}
function check(){
if(first)all({tone:"neutral",label:"Checking\\u2026"});
var ctl=window.AbortController?new AbortController():null,to=setTimeout(function(){ctl&&ctl.abort()},c.timeoutMs);
fetch(c.url,{headers:{accept:"application/json"},credentials:c.credentials,cache:"no-store",signal:ctl?ctl.signal:undefined})
.then(function(r){clearTimeout(to);if(!r.ok)throw new Error(String(r.status));return r.text()})
.then(function(t){var j;try{j=JSON.parse(t)}catch(_){j=null}last=apply(j);first=false;
d.dispatchEvent(new CustomEvent("gui:status",{detail:last}))})
.catch(function(){last={tone:"danger",label:c.unreachableLabel};all(last);first=false;
d.dispatchEvent(new CustomEvent("gui:status",{detail:last}))})}
check();
if(c.intervalMs>0){setInterval(function(){if(!d.hidden)check()},c.intervalMs);
d.addEventListener("visibilitychange",function(){if(!d.hidden)check()})}
})();`;
