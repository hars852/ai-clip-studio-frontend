import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress } from "./Progress";

const meta = {
  title: "UI/Progress",
  component: Progress,
  tags: ["autodocs"],
  args: {
    value: 68,
    label: "Transcribing with Faster-Whisper",
    showValue: true,
    size: "md",
    variant: "primary",
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="space-y-4 max-w-md">
      <Progress value={72} label="Primary Pipeline" variant="primary" size="lg" />
      <Progress value={100} label="Completed" variant="success" size="md" />
      <Progress value={45} label="Quota Used" variant="warning" size="sm" />
      <Progress value={25} label="Storage Error" variant="danger" size="md" />
    </div>
  ),
};
