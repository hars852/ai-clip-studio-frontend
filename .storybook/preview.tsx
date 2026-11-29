import type { Preview } from "@storybook/react-vite";
import { MemoryRouter } from "react-router-dom";
import "../src/index.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      options: {
        dark: { name: "Studio Dark", value: "#090d16" },
        surface: { name: "Card Surface", value: "#0f172a" },
        light: { name: "Light", value: "#f8fafc" },
      },
    },
    layout: "padded",
    a11y: {
      test: "todo",
    },
  },
  initialGlobals: {
    backgrounds: { value: "dark" },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div className="font-sans text-slate-100 antialiased">
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
};

export default preview;
