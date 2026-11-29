import type { Meta, StoryObj } from "@storybook/react-vite";
import { Mail, Lock, Search, Phone, Eye } from "lucide-react";
import { Input } from "./Input";

const meta = {
  title: "UI/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    label: "Project Title",
    placeholder: "Enter project name...",
    type: "text",
    size: "md",
    disabled: false,
    readOnly: false,
    required: false,
  },
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search", "tel"],
    },
    size: {
      control: "inline-radio",
      options: ["sm", "md", "lg"],
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InputTypes: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
      <Input label="Email" type="email" leftIcon={Mail} placeholder="alex@studio.ai" required />
      <Input label="Password" type="password" leftIcon={Lock} rightIcon={Eye} placeholder="••••••••" />
      <Input label="Search" type="search" leftIcon={Search} placeholder="Search clips..." />
      <Input label="Phone" type="tel" leftIcon={Phone} placeholder="+1 (555) 000-0000" />
      <Input label="Clip Duration (sec)" type="number" placeholder="45" />
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
      <Input
        label="With Helper Text"
        placeholder="e.g. YC Podcast Ep 12"
        helperText="Visible across dashboard and clip exports."
      />
      <Input
        label="Error State"
        leftIcon={Mail}
        defaultValue="invalid-email"
        error="Please enter a valid email address."
      />
      <Input label="Disabled" value="Locked configuration" disabled />
      <Input label="Read-Only" value="proj_104_keynote" readOnly />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-3 max-w-md">
      <Input size="sm" label="Small" placeholder="Small input" />
      <Input size="md" label="Medium" placeholder="Medium input" />
      <Input size="lg" label="Large" placeholder="Large input" />
    </div>
  ),
};
