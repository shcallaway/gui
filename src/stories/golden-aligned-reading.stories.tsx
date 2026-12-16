import type { Meta, StoryObj } from "@storybook/react-vite";
import { AppFrame } from "../layouts/app-frame";
import { AppHeaderBrand } from "../layouts/app-header";
import { AppPage } from "../layouts/app-page";
import { PageSection } from "../compositions/page-section";

function AlignedPage({ wide }: { wide?: boolean }) {
  return (
    <AppFrame brand={<AppHeaderBrand>Example</AppHeaderBrand>}>
      <AppPage
        status="ready"
        layout={wide ? "canvas" : "reading"}
        title={wide ? "Projects" : "About"}
      >
        <PageSection>Example content</PageSection>
      </AppPage>
    </AppFrame>
  );
}

const meta = {
  title: "Golden/Aligned reading",
  component: AlignedPage,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AlignedPage>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export { AlignedPage };
