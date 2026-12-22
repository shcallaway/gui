import { hasText } from "../lib/has-text";
import { escapeHtml, renderInline, slugify } from "./escape";
import { type HtmlToneInput, normalizeTone } from "./tone";

/**
 * Long-form content as data, so a page's copy is never hand-built HTML.
 * Text fields take the inline markup of `renderInline` (code, bold, links);
 * a bare string in a `blocks` array is a paragraph.
 */
export type Block =
  | { kind: "paragraph"; text: string }
  | { kind: "heading"; text: string; level?: 3 | 4; id?: string }
  | { kind: "list"; items: readonly string[]; ordered?: boolean }
  | {
      kind: "code";
      code: string;
      /** Header text ("Endpoint", "Claude Code"). Without it the copy button sits beside the code. */
      label?: string;
      /** Wrap long lines instead of scrolling. */
      wrap?: boolean;
    }
  | {
      kind: "callout";
      text: string | readonly string[];
      tone?: HtmlToneInput;
      title?: string;
    }
  | {
      kind: "table";
      head: readonly string[];
      rows: readonly (readonly string[])[];
    }
  | {
      kind: "steps";
      steps: readonly { title: string; blocks: readonly (Block | string)[] }[];
    }
  /** Trusted HTML, inserted as is. Escape every interpolated value. */
  | { kind: "html"; html: string };

export type BlockInput = Block | string;

const COPY_BUTTON =
  '<button type="button" class="gui-btn" data-variant="ghost" data-size="sm" data-copy>Copy</button>';

function renderCode(block: Extract<Block, { kind: "code" }>): string {
  const attrs = `class="gui-code" data-code${hasText(block.label) ? "" : " data-bare"}${block.wrap === true ? " data-wrap" : ""}`;
  const pre = `<pre tabindex="0"><code>${escapeHtml(block.code)}</code></pre>`;
  return hasText(block.label)
    ? `<figure ${attrs}><div class="gui-code-head"><span>${escapeHtml(block.label)}</span>${COPY_BUTTON}</div>${pre}</figure>`
    : `<figure ${attrs}>${pre}${COPY_BUTTON}</figure>`;
}

export function renderBlocks(
  blocks: readonly BlockInput[],
  used: Set<string> = new Set(),
): string {
  return blocks
    .map((input): string => {
      const block: Block =
        typeof input === "string" ? { kind: "paragraph", text: input } : input;
      switch (block.kind) {
        case "paragraph":
          return `<p>${renderInline(block.text)}</p>`;
        case "heading": {
          const level = block.level ?? 3;
          const id = block.id ?? slugify(block.text, used);
          return `<h${level} id="${escapeHtml(id)}">${renderInline(block.text)}</h${level}>`;
        }
        case "list": {
          const tag = block.ordered === true ? "ol" : "ul";
          return `<${tag}>${block.items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</${tag}>`;
        }
        case "code":
          return renderCode(block);
        case "callout": {
          const texts =
            typeof block.text === "string" ? [block.text] : block.text;
          return `<div class="gui-callout" data-tone="${normalizeTone(block.tone)}">${hasText(block.title) ? `<strong>${renderInline(block.title)}</strong>` : ""}${texts.map((t) => `<p>${renderInline(t)}</p>`).join("")}</div>`;
        }
        case "table":
          return `<table><thead><tr>${block.head.map((h) => `<th scope="col">${renderInline(h)}</th>`).join("")}</tr></thead><tbody>${block.rows.map((row) => `<tr>${row.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
        case "steps":
          return `<ol class="gui-steps">${block.steps
            .map(
              (step) =>
                `<li><h3>${renderInline(step.title)}</h3>${renderBlocks(step.blocks, used)}</li>`,
            )
            .join("")}</ol>`;
        case "html":
          return block.html;
        default:
          return "";
      }
    })
    .join("");
}
