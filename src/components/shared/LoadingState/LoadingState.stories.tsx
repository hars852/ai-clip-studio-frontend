import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoadingState } from "./LoadingState";

const meta = {
  title: "Shared/LoadingState",
  component: LoadingState,
  tags: ["autodocs"],
  args: {
    variant: "spinner",
    label: "Loading studio resources...",
  },
} satisfies Meta<typeof LoadingState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const BrandSpinner: Story = {};

export const CardsSkeleton: Story = {
  args: {
    variant: "cards",
    count: 3,
  },
};
