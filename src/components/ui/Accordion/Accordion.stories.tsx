import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion } from "./Accordion";

const faqItems = [
  {
    id: "1",
    title: "What video formats are supported?",
    subtitle: "MP4, MOV, WebM up to 2GB",
    content: "Upload standard H.264/MP4 or MOV recordings. FFprobe validates codecs before extraction.",
  },
  {
    id: "2",
    title: "How does 9:16 Smart Reframing work?",
    subtitle: "MediaPipe speaker tracking",
    content: "Our Python worker detects face landmarks to keep active speakers centered in vertical frames.",
  },
  {
    id: "3",
    title: "Can I edit the generated subtitles?",
    content: "Yes—you can edit every spoken word and switch between Hormozi Pop, Karaoke, and Minimal presets.",
  },
];

const meta = {
  title: "UI/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  args: {
    items: faqItems,
    defaultOpenIds: ["1"],
    allowMultiple: false,
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllowMultiple: Story = {
  args: {
    allowMultiple: true,
    defaultOpenIds: ["1", "2"],
  },
};
