import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, type CheckboxProps } from "./Checkbox";

const meta = {
  title: "UI/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: {
    label: "Burn animated subtitles into video",
    description: "Renders word-highlighted captions directly onto the MP4 stream.",
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

function InteractiveCheckboxDemo(args: CheckboxProps) {
  const [checked, setChecked] = useState(true);
  return (
    <Checkbox
      {...args}
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    />
  );
}

export const Interactive: Story = {
  render: (args) => <InteractiveCheckboxDemo {...args} />,
};

export const States: Story = {
  render: () => (
    <div className="space-y-3">
      <Checkbox label="Checked option" checked onChange={() => {}} />
      <Checkbox label="Unchecked option" checked={false} onChange={() => {}} />
      <Checkbox label="Disabled option" disabled checked onChange={() => {}} />
      <Checkbox label="Accept terms" error="You must accept terms to continue." />
    </div>
  ),
};
