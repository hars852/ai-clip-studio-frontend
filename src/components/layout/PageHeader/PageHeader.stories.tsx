import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";
import { PageHeader } from "./PageHeader";
import { Badge } from "../../ui/Badge";
import { Button } from "../../ui/Button";

const meta = {
  title: "Layout/PageHeader",
  component: PageHeader,
  tags: ["autodocs"],
  args: {
    title: "AI Generated Short Clips",
    subtitle: "Ranked by viral retention potential, hook strength, and completeness",
  },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <PageHeader
      {...args}
      breadcrumbs={[
        { label: "Dashboard", to: "/dashboard" },
        { label: "AI Clips" },
      ]}
      badge={<Badge variant="primary" size="xs">AI Highlights</Badge>}
      onBack={() => {}}
      actions={
        <Button icon={Plus} size="md">
          New Video Upload
        </Button>
      }
    />
  ),
};
