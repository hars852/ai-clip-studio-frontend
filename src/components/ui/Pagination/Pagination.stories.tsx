import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pagination, type PaginationProps } from "./Pagination";

const meta = {
  title: "UI/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  args: {
    currentPage: 2,
    totalPages: 5,
    onPageChange: () => {},
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

function InteractivePaginationDemo(args: PaginationProps) {
  const [page, setPage] = useState(args.currentPage);
  return (
    <div className="max-w-md">
      <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />
    </div>
  );
}

export const Interactive: Story = {
  render: (args) => <InteractivePaginationDemo {...args} />,
};
