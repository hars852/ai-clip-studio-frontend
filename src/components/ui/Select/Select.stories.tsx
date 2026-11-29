import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select";

const sortOptions = [
  { label: "Highest Viral Score", value: "score_desc" },
  { label: "Lowest Viral Score", value: "score_asc" },
  { label: "Longest Duration", value: "duration" },
  { label: "Recently Generated", value: "newest" },
];

const meta = {
  title: "UI/Select",
  component: Select,
  tags: ["autodocs"],
  args: {
    label: "Sort Clips By",
    options: sortOptions,
    size: "md",
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const VariantsAndStates: Story = {
  render: () => (
    <div className="space-y-4 max-w-sm">
      <Select
        label="Resolution"
        placeholder="Choose resolution"
        defaultValue=""
        options={[
          { label: "1080p Full HD", value: "1080p" },
          { label: "720p HD", value: "720p" },
          { label: "4K Ultra HD (Pro)", value: "4k", disabled: true },
        ]}
        helperText="Higher resolutions take slightly longer to encode."
      />
      <Select
        label="Aspect Ratio"
        options={sortOptions}
        error="Please select a valid target format."
      />
      <Select label="Disabled" options={sortOptions} disabled />
    </div>
  ),
};
