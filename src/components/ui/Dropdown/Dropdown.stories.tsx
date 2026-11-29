import type { Meta, StoryObj } from "@storybook/react-vite";
import { Settings, Download, Trash2, ChevronDown, Sliders } from "lucide-react";
import { Dropdown } from "./Dropdown";
import { Button } from "../Button";

const meta = {
  title: "UI/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  args: {
    trigger: null,
    items: [],
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="h-52 flex items-start justify-center pt-4">
      <Dropdown
        align="left"
        header={
          <div>
            <p className="text-xs font-bold text-white">Alex Mercer</p>
            <p className="text-[11px] text-slate-400">alex@creatorlabs.ai</p>
          </div>
        }
        trigger={
          <Button variant="secondary" size="sm" rightIcon={ChevronDown}>
            Clip Actions
          </Button>
        }
        items={[
          { id: "edit", label: "Open in Editor", icon: Sliders, onClick: () => {} },
          { id: "export", label: "Export 1080p MP4", icon: Download, onClick: () => {} },
          { id: "settings", label: "Clip Settings", icon: Settings, onClick: () => {} },
          {
            id: "delete",
            label: "Delete Clip",
            icon: Trash2,
            danger: true,
            dividerBefore: true,
            onClick: () => {},
          },
        ]}
      />
    </div>
  ),
};
