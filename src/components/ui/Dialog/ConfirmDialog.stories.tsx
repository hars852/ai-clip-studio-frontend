import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Trash2 } from "lucide-react";
import { ConfirmDialog, type ConfirmDialogProps } from "./ConfirmDialog";
import { Button } from "../Button";

const meta = {
  title: "UI/ConfirmDialog",
  component: ConfirmDialog,
  tags: ["autodocs"],
  args: {
    isOpen: false,
    onClose: () => {},
    onConfirm: () => {},
    title: "Delete Video Project?",
    description:
      "This will permanently remove the source video, generated transcript, and all 5 short clips from storage.",
    confirmLabel: "Delete Permanently",
    variant: "danger",
  },
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

function InteractiveConfirmDemo(args: ConfirmDialogProps) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button variant="destructive" icon={Trash2} onClick={() => setOpen(true)}>
        Delete Project
      </Button>
      <ConfirmDialog
        {...args}
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </div>
  );
}

export const Interactive: Story = {
  render: (args) => <InteractiveConfirmDemo {...args} />,
};
