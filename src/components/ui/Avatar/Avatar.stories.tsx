import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar";

const meta = {
  title: "UI/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: {
    name: "Alex Mercer",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
    size: "md",
    status: "online",
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SizesAndFallback: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Avatar name="Alex Mercer" size="xs" />
      <Avatar name="Alex Mercer" size="sm" status="online" />
      <Avatar name="Harsh Prajapati" size="md" status="busy" />
      <Avatar name="Creator Studio" size="lg" status="offline" />
    </div>
  ),
};
