import type { Meta, StoryObj } from "@storybook/react-vite";
import { Separator } from "./Separator";

const meta = {
  title: "UI/Separator",
  component: Separator,
  tags: ["autodocs"],
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => (
    <div className="space-y-4 max-w-md">
      <p className="text-xs text-slate-300">Section One</p>
      <Separator />
      <p className="text-xs text-slate-300">Section Two</p>
      <Separator label="OR CONTINUE WITH" />
      <p className="text-xs text-slate-300">Section Three</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="flex items-center gap-4 h-8 text-xs text-slate-300">
      <span>9:16 Vertical</span>
      <Separator orientation="vertical" />
      <span>1080p FHD</span>
      <Separator orientation="vertical" />
      <span>Burned Captions</span>
    </div>
  ),
};
