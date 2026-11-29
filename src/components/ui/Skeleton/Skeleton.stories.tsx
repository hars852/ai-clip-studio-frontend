import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./Skeleton";

const meta = {
  title: "UI/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CardSkeleton: Story = {
  render: () => (
    <div className="max-w-xs p-4 rounded-2xl border border-slate-800 bg-slate-900/60 space-y-3">
      <Skeleton className="aspect-video w-full" />
      <Skeleton variant="text" className="w-3/4" />
      <Skeleton variant="text" className="w-1/2" />
      <div className="flex items-center gap-2 pt-2">
        <Skeleton variant="circle" className="w-7 h-7" />
        <Skeleton variant="text" className="w-24" />
      </div>
    </div>
  ),
};
