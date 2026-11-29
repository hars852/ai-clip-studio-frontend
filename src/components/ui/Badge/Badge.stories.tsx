import type { Meta, StoryObj } from "@storybook/react-vite";
import { CheckCircle2, Flame, Clock, AlertTriangle } from "lucide-react";
import { Badge } from "./Badge";

const meta = {
  title: "UI/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: {
    children: "Ready",
    variant: "primary",
    size: "sm",
    dot: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "danger", "info", "neutral"],
    },
    size: {
      control: "inline-radio",
      options: ["xs", "sm", "md"],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="primary" icon={Flame}>Viral 95</Badge>
      <Badge variant="secondary">Creator Pro</Badge>
      <Badge variant="success" icon={CheckCircle2}>Completed</Badge>
      <Badge variant="warning" icon={Clock}>Queued</Badge>
      <Badge variant="danger" icon={AlertTriangle}>Failed</Badge>
      <Badge variant="info" dot>Processing</Badge>
      <Badge variant="neutral">9:16 Vertical</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge size="xs">Extra Small</Badge>
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
    </div>
  ),
};
