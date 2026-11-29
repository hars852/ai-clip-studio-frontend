import type { Meta, StoryObj } from "@storybook/react-vite";
import { Sparkles, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./Card";
import { Badge } from "../Badge";
import { Button } from "../Button";

const meta = {
  title: "UI/Card",
  component: Card,
  tags: ["autodocs"],
  args: {
    variant: "default",
    padding: "md",
    children: null,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "elevated", "interactive", "gradient"],
    },
    padding: {
      control: "inline-radio",
      options: ["none", "sm", "md", "lg"],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="max-w-sm">
      <Card {...args}>
        <CardHeader>
          <div>
            <CardTitle>YC Podcast - $10M ARR</CardTitle>
            <CardDescription>42:15 • 5 high-retention clips</CardDescription>
          </div>
          <Badge variant="success">Ready</Badge>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-slate-300">
            Transcript and vertical reframes have completed rendering.
          </p>
        </CardContent>
        <CardFooter>
          <span className="text-xs text-slate-400">2 hours ago</span>
          <Button size="sm" rightIcon={ArrowRight}>Open</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
      <Card variant="default">
        <CardTitle>Default Card</CardTitle>
        <CardDescription>Standard container surface.</CardDescription>
      </Card>
      <Card variant="elevated">
        <CardTitle>Elevated Card</CardTitle>
        <CardDescription>Deeper shadow for emphasis.</CardDescription>
      </Card>
      <Card variant="interactive">
        <CardTitle>Interactive Card</CardTitle>
        <CardDescription>Hover highlight and subtle lift.</CardDescription>
      </Card>
      <Card variant="gradient">
        <CardHeader className="mb-1">
          <CardTitle className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-400" />
            Gradient Hero Card
          </CardTitle>
        </CardHeader>
        <CardDescription>Used for primary studio callouts.</CardDescription>
      </Card>
    </div>
  ),
};
