// Framework-free HTML renderers for servers, imported from a dedicated subpath
// so backends never pull in React. Every page inlines one stylesheet generated
// from theme.css, so colour, type and radius have a single owner, light and
// dark:
//
//   import { renderSetupPage, renderConsentPage } from "@shcallaway/gui/html";
//
// Pages: renderStatusPage (one-screen message), renderDocsPage,
// renderPortalPage, renderConsentPage, renderSetupPage (setup guide + live
// status). The file `dist/html.js` imports nothing, so a server that cannot
// install the package may copy it as is.
export { escapeHtml, renderInline } from "./html/escape";
export { htmlCss } from "./html/css";
export { renderStatusPage, statusPageCss } from "./html/status-page";
export type { StatusPageOptions, StatusPageTone } from "./html/status-page";
export { renderDocsPage } from "./html/docs-page";
export type { DocsPageOptions, DocsSection } from "./html/docs-page";
export { renderPortalPage } from "./html/portal-page";
export type {
  PortalItem,
  PortalPageOptions,
  PortalSection,
} from "./html/portal-page";
export { renderConsentPage } from "./html/consent-page";
export type {
  ConsentClient,
  ConsentField,
  ConsentGrant,
  ConsentPageOptions,
} from "./html/consent-page";
export { renderSetupPage } from "./html/setup-page";
export type {
  SetupConnection,
  SetupNotice,
  SetupPageOptions,
  SetupStep,
  SetupTroubleshooting,
} from "./html/setup-page";
export type { Block, BlockInput } from "./html/blocks";
export type {
  HtmlAction,
  HtmlLink,
  HtmlPageOptions,
} from "./html/document";
export type {
  LiveStatusOptions,
  PageStatus,
  StatusState,
} from "./html/live-status";
export type { HtmlTone, HtmlToneInput } from "./html/tone";
