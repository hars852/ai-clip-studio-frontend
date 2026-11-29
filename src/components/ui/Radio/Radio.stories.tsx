import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RadioGroup, type RadioGroupProps } from "./RadioGroup";

const ratioOptions = [
  { label: "9:16 Vertical", value: "9:16", description: "Shorts, Reels & TikTok" },
  { label: "1:1 Square", value: "1:1", description: "LinkedIn & Instagram Feed" },
  { label: "16:9 Landscape", value: "16:9", description: "YouTube Highlights" },
];

const meta = {
  title: "UI/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  args: {
    label: "Output Format",
    options: ratioOptions,
    value: "9:16",
    onChange: () => {},
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

function InteractiveRadioDemo(args: RadioGroupProps) {
  const [val, setVal] = useState("9:16");
  return <RadioGroup {...args} value={val} onChange={setVal} />;
}

function HorizontalRadioDemo() {
  const [val, setVal] = useState("1080p");
  return (
    <RadioGroup
      label="Export Resolution"
      orientation="horizontal"
      value={val}
      onChange={setVal}
      options={[
        { label: "720p HD", value: "720p" },
        { label: "1080p FHD", value: "1080p" },
        { label: "4K UHD", value: "4k", disabled: true },
      ]}
    />
  );
}

export const Interactive: Story = {
  render: (args) => <InteractiveRadioDemo {...args} />,
};

export const Horizontal: Story = {
  render: () => <HorizontalRadioDemo />,
};
