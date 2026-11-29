import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkles, ArrowRight, Trash2, Upload, Download } from "lucide-react";
import { Button } from "./Button";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Save Changes",
    variant: "primary",
    size: "md",
    disabled: false,
    loading: false,
    active: false,
    fullWidth: false,
    iconOnly: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "destructive", "link"],
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" icon={Sparkles}>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive" icon={Trash2}>Destructive</Button>
      <Button variant="link" rightIcon={ArrowRight}>Link Action</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm" icon={Upload}>Small</Button>
      <Button size="md" icon={Upload}>Medium</Button>
      <Button size="lg" icon={Upload}>Large</Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button icon={Upload}>Before Text</Button>
      <Button variant="secondary" rightIcon={ArrowRight}>After Text</Button>
      <Button variant="outline" icon={Download} iconOnly aria-label="Download clip" />
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button loading>Processing...</Button>
      <Button disabled>Disabled</Button>
      <Button variant="outline" active>Active State</Button>
    </div>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <div className="max-w-sm">
      <Button fullWidth icon={Sparkles}>Start AI Processing</Button>
    </div>
  ),
};
