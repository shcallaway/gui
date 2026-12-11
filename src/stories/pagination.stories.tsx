import type { Meta, StoryObj } from "@storybook/react-vite";

import { Pagination } from "../components/pagination";
import { phone390 } from "./_helpers";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { page: 2, pageCount: 10, total: 240, pageSize: 25 },
};

/** The first page: Previous is disabled. */
export const FirstPage: Story = {
  args: { page: 1, pageCount: 10, total: 240, pageSize: 25 },
};

/** The last page is partial; Next is disabled. */
export const LastPage: Story = {
  args: { page: 10, pageCount: 10, total: 240, pageSize: 25 },
};

/** Without a total the summary reads "Page 3 of 8". */
export const Empty: Story = { args: { page: 3, pageCount: 8 } };

/** Pages are URLs: each button is a real link. */
export const Links: Story = {
  args: {
    page: 2,
    pageCount: 10,
    total: 240,
    pageSize: 25,
    hrefFor: (page) => `?page=${page}`,
  },
};

export const LongText: Story = {
  args: {
    page: 40000,
    pageCount: 493827,
    total: 12345678,
    pageSize: 25,
  },
};

export const ErrorState: Story = {
  args: { page: 1, pageCount: 1, total: 0, pageSize: 25 },
};

export const Mobile390: Story = { ...phone390, ...Default };
