import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bell } from "lucide-react";
import { Popover } from "./Popover";
import { Button } from "../Button";

const meta = {
  title: "UI/Popover",
  component: Popover,
  tags: ["autodocs"],
  args: {
    trigger: null,
    children: null,
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="h-44 flex items-start justify-center pt-4">
      <Popover
        align="left"
        trigger={
          <Button variant="secondary" size="sm" icon={Bell}>
            Notifications
          </Button>
        }
      >
        <div className="space-y-2">
          <div className="font-bold text-slate-200 pb-2 border-b border-slate-800">
            Notifications
          </div>
          <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
            <div className="font-semibold text-emerald-400">Processing Complete</div>
            <div className="text-slate-400 text-[11px] mt-0.5">
              3 vertical clips rendered for YC Podcast
            </div>
          </div>
        </div>
      </Popover>
    </div>
  ),
};
