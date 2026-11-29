import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "./Alert";
import { Button } from "../Button";

const meta = {
  title: "UI/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: {
    variant: "info",
    title: "Demo Mode Active",
    description: "Backend API is unreachable; displaying local sample clips.",
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-3 max-w-xl">
      <Alert
        variant="info"
        title="Whisper Model Ready"
        description="Faster-Whisper small model is active for speech transcription."
      />
      <Alert
        variant="success"
        title="Render Completed"
        description="3 vertical clips exported and ready for download."
        onDismiss={() => {}}
      />
      <Alert
        variant="warning"
        title="Low Quota"
        description="You have 12 processing minutes remaining this billing cycle."
      />
      <Alert
        variant="error"
        title="FFmpeg Render Failed"
        description="Unable to extract audio track from corrupted MP4."
        action={<Button size="sm" variant="destructive">Retry</Button>}
      />
    </div>
  ),
};
