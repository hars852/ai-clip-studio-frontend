import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SearchBar, type SearchBarProps } from "./SearchBar";

const meta = {
  title: "Shared/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  args: {
    value: "",
    onChange: () => {},
    placeholder: "Search clips by hook or title...",
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

function InteractiveSearchDemo(args: SearchBarProps) {
  const [q, setQ] = useState("Startup");
  return (
    <div className="max-w-sm">
      <SearchBar {...args} value={q} onChange={setQ} />
    </div>
  );
}

export const Interactive: Story = {
  render: (args) => <InteractiveSearchDemo {...args} />,
};
