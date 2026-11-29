import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { UploadCloud } from "lucide-react";
import { Modal, type ModalProps } from "./Modal";
import { Button } from "../Button";
import { Input } from "../Input";

const meta = {
  title: "UI/Modal",
  component: Modal,
  tags: ["autodocs"],
  args: {
    isOpen: false,
    onClose: () => {},
    title: "Upload Video for AI Clipping",
    subtitle: "Configure aspect ratio and caption style",
    size: "md",
    children: null,
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

function InteractiveModalDemo(args: ModalProps) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button icon={UploadCloud} onClick={() => setOpen(true)}>
        Open Modal
      </Button>
      <Modal
        {...args}
        isOpen={open}
        onClose={() => setOpen(false)}
        icon={UploadCloud}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Confirm</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Project Title" placeholder="Startup Podcast Ep 14" />
          <p className="text-xs text-slate-400">
            Press Escape or click outside to close this modal dialog.
          </p>
        </div>
      </Modal>
    </div>
  );
}

export const Interactive: Story = {
  render: (args) => <InteractiveModalDemo {...args} />,
};
