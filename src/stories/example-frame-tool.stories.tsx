import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppFrame } from "../layouts/app-frame";
import type { AppFrameWidth } from "../layouts/app-shell";
import { AppAccountMenu, AppHeaderBrand } from "../layouts/app-header";
import { AppPage } from "../layouts/app-page";
import { PageSection } from "../compositions/page-section";
import { Prose } from "../compositions/prose";
import {
  DataList,
  DataListItem,
  ListRow,
  ListRowContent,
  ListRowMeta,
  ListRowTitle,
} from "../components/list-row";

const nav = [
  "Inbox",
  "Mode",
  "Always ask",
  "Passkeys",
  "Policies",
  "Notifications",
].map((label, index) => ({
  label,
  href: `#${label.toLowerCase()}`,
  active: index === 0,
}));

/**
 * The frame contract: the brand, the page title and the list share one left
 * edge, and the account control and the list share one right edge, on every
 * page of the app. Six tabs and a long email still fit on one row; below the
 * fit the tabs move into the menu sheet instead of wrapping.
 */
function FramePage({ frame = "tool" }: { frame?: AppFrameWidth }) {
  return (
    <AppFrame
      frame={frame}
      brand={<AppHeaderBrand>Example</AppHeaderBrand>}
      nav={nav}
      account={
        <AppAccountMenu
          label="a.very.long.reviewer.address@example.com"
          onSignOut={() => {}}
        />
      }
    >
      <AppPage status="ready" title={frame === "tool" ? "Inbox" : "Records"}>
        <PageSection>
          <Prose>
            <p>
              Text keeps its reading measure inside any frame; the list below
              fills the frame.
            </p>
          </Prose>
          <DataList>
            {["First item", "Second item", "Third item"].map((title) => (
              <DataListItem key={title}>
                <ListRow>
                  <ListRowContent>
                    <ListRowTitle>{title}</ListRowTitle>
                    <ListRowMeta>example-service · 2 min ago</ListRowMeta>
                  </ListRowContent>
                </ListRow>
              </DataListItem>
            ))}
          </DataList>
        </PageSection>
      </AppPage>
    </AppFrame>
  );
}

const meta = {
  title: "Examples/Frame tool",
  component: FramePage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof FramePage>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export { FramePage };
