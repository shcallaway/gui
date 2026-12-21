import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Prose,
  ProseCallout,
  ProseStep,
  ProseSteps,
} from "../compositions/prose";
import { CodeBlock } from "../components/code-block";
import { phone390 } from "./_helpers";

const meta = {
  title: "Compositions/Prose",
  component: Prose,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Prose>;

export default meta;
type Story = StoryObj<typeof meta>;

const longToken =
  "a-deliberately-long-unbroken-token-that-has-no-spaces-and-must-wrap-inside-its-column";

export const Default: Story = {
  render: () => (
    <Prose>
      <h2>Add the server</h2>
      <p>
        Add a remote server using Streamable HTTP, then send your personal token
        as a bearer header. Read the <a href="#scopes">scopes</a> first:{" "}
        <strong>start read-only</strong>, and call <code>search</code> to check.
      </p>
      <pre>
        <code>{`claude mcp add --transport http spotify https://spotify-mcp.example.com/mcp \\
  --header "Authorization: Bearer <YOUR_TOKEN>"`}</code>
      </pre>
      <h3 id="scopes">Scopes</h3>
      <ul>
        <li>
          <code>library:read</code> saved tracks and playlists
        </li>
        <li>
          <code>playback:write</code> play, pause and skip
          <ul>
            <li>Off by default</li>
          </ul>
        </li>
      </ul>
      <ol>
        <li>Create a token.</li>
        <li>Copy it. It is shown once.</li>
      </ol>
      <table>
        <thead>
          <tr>
            <th>Status</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>401</td>
            <td>Token missing, mistyped or revoked</td>
          </tr>
          <tr>
            <td>403</td>
            <td>Token lacks the scope</td>
          </tr>
        </tbody>
      </table>
      <blockquote>The operator token never goes into a client.</blockquote>
    </Prose>
  ),
};

export const Empty: Story = {
  render: () => (
    <Prose>
      <p>No guide has been written for this server yet.</p>
    </Prose>
  ),
};

export const Callouts: Story = {
  render: () => (
    <Prose>
      <ProseCallout title="Neutral">A note that adds context.</ProseCallout>
      <ProseCallout tone="info" title="Info">
        Tokens last 90 days.
      </ProseCallout>
      <ProseCallout tone="success" title="Connected">
        Spotify is linked to this account.
      </ProseCallout>
      <ProseCallout tone="warning" title="Sandbox">
        You can link test institutions only.
      </ProseCallout>
      <ProseCallout tone="danger" title="Revoked">
        Create a new token to reconnect.
      </ProseCallout>
    </Prose>
  ),
};

export const Steps: Story = {
  render: () => (
    <Prose>
      <ProseSteps>
        <ProseStep title="Sign in">
          <p>Open the account page and follow the one-time link.</p>
        </ProseStep>
        <ProseStep title="Connect Spotify">
          <p>
            Choose <strong>Connect</strong> and approve the permissions.
          </p>
          <ProseCallout tone="warning">
            Playback control needs a Premium account.
          </ProseCallout>
        </ProseStep>
        <ProseStep title="Add the endpoint">
          <CodeBlock
            label="Claude Code"
            value="claude mcp add --transport http spotify https://spotify-mcp.example.com/mcp"
            wrap
          />
        </ProseStep>
      </ProseSteps>
    </Prose>
  ),
};

export const LongText: Story = {
  render: () => (
    <Prose>
      <h2>{longToken}</h2>
      <p>
        A paragraph with {longToken} and a link <a href="#x">{longToken}</a> to
        prove wrapping.
      </p>
      <pre>
        <code>{longToken.repeat(3)}</code>
      </pre>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{longToken}</td>
            <td>{longToken}</td>
          </tr>
        </tbody>
      </table>
    </Prose>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <Prose>
      <h2>Connection problems</h2>
      <ProseCallout tone="danger" title="The server is not answering">
        Requests time out. Nothing you configured has changed.
      </ProseCallout>
    </Prose>
  ),
};

export const Reading: Story = {
  render: () => (
    <Prose variant="reading">
      <h1>Home lab backup plan</h1>
      <p>
        Nightly snapshots go to the NAS, weekly copies go off site. Read the{" "}
        <a href="#restore">restore drill</a> before changing anything:{" "}
        <strong>a backup is only real once it has been restored</strong>, and{" "}
        <mark>the last drill was in June</mark>.
      </p>
      <ProseCallout tone="info" title="Note">
        Snapshots keep 14 daily and 8 weekly copies.
      </ProseCallout>
      <h2 id="restore">Restore drill</h2>
      <ol>
        <li>Pick a random dataset.</li>
        <li>
          Restore it to <code>/tmp/drill</code>.
        </li>
      </ol>
      <pre>
        <code>{`zfs send tank/data@weekly | ssh nas zfs recv backup/data`}</code>
      </pre>
      <table>
        <thead>
          <tr>
            <th>Dataset</th>
            <th>Size</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>photos</td>
            <td>412 GB</td>
          </tr>
          <tr>
            <td>documents</td>
            <td>38 GB</td>
          </tr>
        </tbody>
      </table>
      <blockquote>Test the thing you are afraid to test.</blockquote>
    </Prose>
  ),
};

export const ReadingMobile390: Story = { ...phone390, ...Reading };

export const Mobile390: Story = { ...phone390, ...Default };
