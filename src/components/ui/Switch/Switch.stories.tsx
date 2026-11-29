import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch, type SwitchProps } from "./Switch";

const meta = {
  title: "UI/Switch",
  component: Switch,
  tags: ["autodocs"],
  args: {
    checked: true,
    onChange: () => {},
    label: "Smart Face Tracking",
    description: "Use MediaPipe to keep active speaker centered in 9:16 crops.",
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

function InteractiveSwitchDemo(args: SwitchProps) {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="max-w-md">
      <Switch {...args} checked={enabled} onChange={setEnabled} />
    </div>
  );
}

export const Interactive: Story = {
  render: (args) => <InteractiveSwitchDemo {...args} />,
};

export const States: Story = {
  render: () => (
    <div className="space-y-4 max-w-md">
      <Switch label="Email Notifications" checked={true} onChange={() => {}} />
      <Switch label="Browser Push Alerts (Small)" size="sm" checked={false} onChange={() => {}} />
      <Switch label="Disabled Switch" checked={true} disabled onChange={() => {}} />
    </div>
  ),
};
