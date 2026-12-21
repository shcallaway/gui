---
"@shcallaway/gui": major
---

Adopt best-in-class practice.

- Components are re-based on shadcn/ui's stock look (Radix primitives): `Button`, `Card`, `Input`, `Textarea`, `Select`, `Checkbox`, `Badge`, `Alert`, `Tabs`, `ToggleGroup`, `Tooltip`, `Dialog`, `DropdownMenu`, `Toast`. The public API is unchanged. `Badge` `default` is now the solid primary badge (shadcn); use `secondary` for the grey one. `Button` `ghost` now fills on hover; `ghost-destructive` is deprecated.
- Tokens are layered: Radix 12-step base scales, shadcn functional names, component tokens. Identity (indigo accent, Inter) lives only in token values. Default radius is 0.625rem.
- Golden screens are no longer a CI gate or a baseline set: they are `Examples/*` stories, copyable page examples. `gui-check` no longer has V1 and `check:visual` is gone.
- New `guidelines.md` (Storybook: Introduction → Guidelines, package export `@shcallaway/gui/guidelines.md`) with Do / Don't per component; `consumer-agents.md` is now a short pointer to it.
- Chromatic workflow for component stories (non-blocking, off until configured).
