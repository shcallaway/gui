import type {
  ConsentPageOptions,
  DocsPageOptions,
  PortalPageOptions,
  SetupPageOptions,
} from "../html";

const endpoint = "https://spotify-mcp.example.com/mcp";

export const docsFixture: DocsPageOptions = {
  brand: "Spotify MCP",
  nav: [
    { label: "Docs", href: "/docs" },
    { label: "Status", href: "/status" },
  ],
  title: "Connect an MCP client",
  description:
    "Add the server to Claude, Cursor or any client that speaks Streamable HTTP, then check it with one call.",
  meta: ["Updated Nov 22", "4 min read"],
  actions: [
    { label: "Open account", href: "/account", variant: "primary" },
    { label: "Source", href: "https://github.com/shcallaway", variant: "link" },
  ],
  sections: [
    {
      title: "Before you start",
      blocks: [
        "You need a personal MCP token from the **Access tokens** page. It is shown once, so copy it before you leave.",
        {
          kind: "callout",
          tone: "warning",
          title: "Use your own token",
          text: "The operator token authenticates the server itself. Never paste it into a client.",
        },
      ],
    },
    {
      title: "Add the server",
      blocks: [
        "Add a remote server using Streamable HTTP at this URL and send the token as a bearer header.",
        { kind: "code", label: "Endpoint", code: endpoint, wrap: true },
        {
          kind: "code",
          label: "Claude Code",
          code: `claude mcp add --transport http spotify ${endpoint} \\\n  --header "Authorization: Bearer <YOUR_TOKEN>"`,
        },
        {
          kind: "code",
          label: "JSON config",
          code: `{\n  "mcpServers": {\n    "spotify": {\n      "url": "${endpoint}",\n      "headers": { "Authorization": "Bearer <YOUR_TOKEN>" }\n    }\n  }\n}`,
        },
      ],
    },
    {
      title: "Scopes",
      blocks: [
        "A token carries only the scopes you tick when you create it. Start read-only.",
        {
          kind: "table",
          head: ["Scope", "Allows", "Default"],
          rows: [
            ["`library:read`", "Saved tracks, albums and playlists", "On"],
            ["`playback:read`", "Current device and queue", "On"],
            ["`playback:write`", "Play, pause, skip and queue", "Off"],
          ],
        },
      ],
    },
    {
      title: "Verify the connection",
      blocks: [
        {
          kind: "steps",
          steps: [
            {
              title: "Reload the tools",
              blocks: ["In your client, reload the server's tools."],
            },
            {
              title: "Call `search`",
              blocks: [
                "Search for `current_user`, then `execute` it. The profile it returns should be yours.",
              ],
            },
          ],
        },
        {
          kind: "list",
          items: [
            "**401**: the token is missing, mistyped, expired or revoked.",
            "**403**: the token lacks the scope for that operation.",
          ],
        },
      ],
    },
  ],
  previous: { label: "Overview", href: "/docs" },
  next: { label: "Scopes and tokens", href: "/docs/tokens" },
  footerText: "Spotify MCP is a private, single-account instance.",
  footerLinks: [{ label: "Privacy", href: "/privacy" }],
};

export const portalFixture: PortalPageOptions = {
  brand: "Spotify MCP",
  nav: [
    { label: "Docs", href: "/docs" },
    { label: "Status", href: "/status" },
  ],
  title: "Your music library, from your AI assistant",
  description:
    "Search your saved tracks, build playlists and control playback from any MCP client.",
  copy: { label: "Endpoint", value: endpoint },
  actions: [
    { label: "Sign in", href: "/login", variant: "primary" },
    { label: "Read the setup guide", href: "/docs", variant: "link" },
  ],
  sections: [
    {
      title: "What it can do",
      items: [
        {
          title: "Library",
          description: "Search and read saved tracks, albums and playlists.",
          href: "/docs#library",
        },
        {
          title: "Playback",
          description: "See the queue, then play, pause and skip on a device.",
          href: "/docs#playback",
        },
        {
          title: "Playlists",
          description: "Create a playlist and add tracks in one call.",
          href: "/docs#playlists",
        },
      ],
    },
  ],
  footerText: "Private, single-account instance. No public sign-up.",
  footerLinks: [
    { label: "Privacy", href: "/privacy" },
    { label: "Operator docs", href: "https://github.com/shcallaway" },
  ],
};

export const consentFixture: ConsentPageOptions = {
  brand: "Vault Cortex",
  client: { name: "Claude", id: "mcp_9f2c41d0a7" },
  resource: "your vault",
  destination: "https://claude.ai",
  grants: [
    { label: "Read and search notes" },
    { label: "Create and edit notes", description: "Inside the vault only." },
  ],
  form: {
    action: "/oauth/decide",
    hidden: { request_id: "req_1" },
    field: {
      name: "token",
      label: "Server token",
      placeholder: "Your MCP_AUTH_TOKEN",
      hint: "Set by whoever hosts this server.",
    },
  },
};

export const setupFixture: SetupPageOptions = {
  brand: "Spotify MCP",
  title: "Spotify MCP",
  description:
    "Search your library and control playback from an MCP client. Connect your account, create a token, add the endpoint.",
  status: { live: true },
  endpoint: { url: endpoint },
  connections: [
    {
      label: "Spotify",
      description: "Premium account for playback control.",
      state: { tone: "warning", label: "Not connected" },
      action: {
        label: "Connect",
        href: "/connect/spotify",
        variant: "primary",
      },
    },
  ],
  steps: [
    {
      title: "Sign in",
      blocks: [
        "Open the [account page](/account), enter your email and follow the one-time link.",
      ],
    },
    {
      title: "Connect Spotify",
      blocks: [
        "Choose **Connect** and approve the permissions. Playback control needs a Premium account.",
      ],
    },
    {
      title: "Create a token",
      blocks: [
        "In **Access tokens**, create a labelled token. It is shown once: copy it into your password manager.",
        {
          kind: "callout",
          tone: "warning",
          text: "Grant `playback:write` only if you want the assistant to play and skip.",
        },
      ],
    },
    {
      title: "Add the endpoint to your client",
      blocks: [
        {
          kind: "code",
          label: "Claude Code",
          code: `claude mcp add --transport http spotify ${endpoint} \\\n  --header "Authorization: Bearer <YOUR_TOKEN>"`,
        },
      ],
    },
  ],
  troubleshooting: [
    {
      problem: "401 Unauthorized",
      fix: "Check the endpoint and the bearer header. Create a new token if it expired.",
    },
    {
      problem: "Spotify says Not connected",
      fix: "Choose **Connect** again. Spotify revokes access when you change your password.",
    },
  ],
  footerText: "Each account keeps its own encrypted Spotify connection.",
  footerLinks: [{ label: "Privacy", href: "/privacy" }],
};

/** A string with no break opportunities, to prove wrapping. */
export const longToken =
  "a-deliberately-long-unbroken-token-that-has-no-spaces-and-must-wrap-inside-its-column-without-overflowing-the-page";
