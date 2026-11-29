import type { Meta, StoryObj } from "@storybook/react-vite";
import { Film, Plus } from "lucide-react";
import { EmptyState } from "./EmptyState";

const meta = {
  title: "Shared/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  args: {
    icon: Film,
    title: "No video projects yet",
    description: "Upload your first long-form video to extract viral short clips.",
    actionLabel: "Upload Video",
    actionIcon: Plus,
    onAction: () => {},
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
