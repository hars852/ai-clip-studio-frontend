import type { Meta, StoryObj } from "@storybook/react-vite";
import { Film, Sparkles, Sliders } from "lucide-react";
import { Tabs } from "./Tabs";

const sampleTabs = [
  {
    id: "clips",
    label: "Generated Clips",
    icon: Sparkles,
    badge: 5,
    content: <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">Showing 5 AI-ranked highlight clips.</div>,
  },
  {
    id: "transcript",
    label: "Transcript",
    icon: Film,
    content: <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">Word-level Whisper transcript segments.</div>,
  },
  {
    id: "settings",
    label: "Export Settings",
    icon: Sliders,
    content: <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">1080p FHD MP4 with burned captions.</div>,
  },
];

const meta = {
  title: "UI/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: {
    items: sampleTabs,
    variant: "pill",
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["pill", "underline"],
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pill: Story = {};

export const Underline: Story = {
  args: {
    variant: "underline",
  },
};
