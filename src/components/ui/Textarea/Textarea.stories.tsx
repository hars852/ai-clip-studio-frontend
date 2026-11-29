import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "./Textarea";

const meta = {
  title: "UI/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: {
    label: "Editable Transcript",
    placeholder: "Edit spoken captions...",
    rows: 3,
    resize: "none",
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHelperAndError: Story = {
  render: () => (
    <div className="space-y-4 max-w-md">
      <Textarea
        label="Transcript Segment"
        defaultValue="We spent $200,000 on paid ads before validating the product."
        helperText="Edits sync directly with burned FFmpeg captions."
      />
      <Textarea
        label="Hook Summary"
        defaultValue="Too short"
        error="Description must be at least 20 characters."
      />
      <Textarea label="Disabled Transcript" value="Read-only archived transcript." disabled />
    </div>
  ),
};
