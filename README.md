# AI Clip Studio — Frontend

Modern SaaS frontend for **AI Clip Studio**, an AI-powered video clipping platform that turns long-form videos (podcasts, keynotes, webinars) into short-form clips for YouTube Shorts, Instagram Reels, and TikTok.

Built with **React 19, Vite 8, TypeScript, Redux Toolkit, Tailwind CSS v4, and Storybook 10**.

---

## Tech Stack

- **Core:** React 19, Vite 8, TypeScript + ES6+ JavaScript
- **State Management:** Redux Toolkit + React Redux (`auth`, `video`, `clip`, `editor`, `project`, `ui` slices)
- **Routing:** React Router DOM v7 (`AppRoutes` + `ProtectedRoute`)
- **Styling & Design System:** Tailwind CSS v4 (`@tailwindcss/vite`) with centralized `@theme` tokens in `src/index.css`
- **Component Documentation:** Storybook 10 (`@storybook/react-vite`, `@storybook/addon-docs`, `@storybook/addon-a11y`)
- **Forms & Validation:** React Hook Form + Zod (`@hookform/resolvers`)
- **HTTP & Notifications:** Axios + React Hot Toast
- **Icons:** Lucide React

---

## Quick Start

### 1. Install Dependencies

```powershell
cd frontend
npm install
```

### 2. Configure Environment (Optional)

Copy `.env.example` to `.env` if you want to customize the backend API URL:

```powershell
Copy-Item .env.example .env
```

Default values in `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:4000/api
VITE_ENABLE_DEMO_FALLBACK=true
```

### 3. Start the Frontend App

```powershell
npm run dev
```

Open `http://localhost:5173` in your browser.

### 4. Start Storybook (UI Component Library)

```powershell
npm run storybook
```

Open `http://localhost:6006` in your browser to browse interactive stories, props/controls, auto-generated docs, and accessibility checks for every reusable component.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server (`http://localhost:5173`) |
| `npm run storybook` | Start Storybook component workbench (`http://localhost:6006`) |
| `npm run build` | Build production frontend bundle to `dist/` |
| `npm run build-storybook` | Build static Storybook site to `storybook-static/` |
| `npm run lint` | Run ESLint across `.js`, `.jsx`, `.ts`, and `.tsx` files |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run preview` | Preview the production Vite build locally |

---

## Centralized UI Component System

All reusable UI elements live in `src/components/ui/` (strictly typed `.tsx` components styled exclusively with Tailwind CSS) and are documented in Storybook.

### Importing & Using Components

Always import common primitives from the centralized barrel export rather than writing raw HTML elements or duplicate CSS:

```tsx
import { Button, Input, Select, Badge, Card, Modal } from "@/components/ui";
import { SearchBar } from "@/components/shared/SearchBar";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/layout/PageHeader";

<PageHeader title="AI Clips" subtitle="Review and export generated shorts" />
<SearchBar value={query} onChange={setQuery} placeholder="Search clips..." />
<Button variant="primary" size="md">Export 1080p MP4</Button>
<Input label="Email" type="email" placeholder="you@example.com" />
<Select label="Sort By" options={sortOptions} />
```

### Included Components (`src/components/ui/`)

- **Actions & Form Inputs:** `Button`, `Input`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `DatePicker`
- **Feedback & Overlays:** `Modal`, `ConfirmDialog`, `Dropdown`, `Popover`, `Tooltip`, `Alert`, `Badge`, `Spinner`, `Skeleton`, `Progress`
- **Data & Navigation:** `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`), `Table`, `Tabs`, `Pagination`, `Accordion`, `Breadcrumb`, `Avatar`, `Separator`

### Shared & Layout Components

- `src/components/shared/`: `SearchBar`, `EmptyState`, `LoadingState`
- `src/components/layout/`: `DashboardLayout`, `AuthLayout`, `PageHeader`
- `src/components/navbar/`: `Navbar`
- `src/components/sidebar/`: `Sidebar`

### Styling Guidelines

- Use **Tailwind CSS utility classes only**—no per-component/page CSS files, CSS modules, or inline styling overrides.
- Global theme tokens (brand colors, surfaces, status colors) are centralized in `src/index.css` under `@theme`.
- Every UI component must have a corresponding `.stories.tsx` file and pass `npm run typecheck`, `npm run lint`, and `npm run build-storybook`.

---

## Folder Structure

```text
frontend/
├── .storybook/                  # Storybook main.ts & preview.tsx (Tailwind + Router setup)
├── public/                      # Static assets
├── src/
│   ├── assets/                  # Icons, images, videos
│   ├── components/
│   │   ├── layout/              # AuthLayout, DashboardLayout, PageHeader
│   │   ├── navbar/              # Top navigation bar
│   │   ├── shared/              # SearchBar, EmptyState, LoadingState
│   │   ├── sidebar/             # Collapsible & responsive navigation sidebar
│   │   └── ui/                  # Centralized TypeScript UI library + .stories.tsx + DesignSystem.mdx
│   ├── data/                    # Demo fallback videos & clips
│   ├── hooks/                   # Typed Redux hooks (useAppDispatch, useAppSelector)
│   ├── pages/                   # Feature pages (home, dashboard, video, clips, editor, processing, settings, auth)
│   ├── redux/
│   │   ├── slices/              # authSlice, videoSlice, clipSlice, editorSlice, projectSlice, uiSlice
│   │   ├── selectors/           # Memoized selectors
│   │   └── store.js             # Redux Toolkit store
│   ├── routes/                  # AppRoutes & ProtectedRoute
│   ├── services/                # Axios client (api.js) & domain API services
│   ├── types/                   # Shared TypeScript UI types
│   ├── utils/                   # Constants, Tailwind cn helper, time formatters, Zod schemas
│   ├── App.jsx
│   ├── index.css                # Tailwind CSS v4 initialization & @theme tokens
│   └── main.jsx                 # Redux Provider + BrowserRouter entry
├── .env.example
├── eslint.config.js
├── package.json
├── tsconfig.json
└── vite.config.js
```

---

## Routes & Redux Architecture

### Application Routes

| Path | Access | Page |
|---|---|---|
| `/` | Public | SaaS Landing Page (`Home`) |
| `/auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/reset-password` | Public | Authentication Flows |
| `/dashboard` | Protected | Dashboard metrics & recent projects |
| `/videos` | Protected | Source Video Library & upload modal |
| `/clips` | Protected | AI Generated Clips gallery & filters |
| `/editor` | Protected | Interactive Video Editor (`9:16`, `1:1`, `16:9`, trim, captions, export) |
| `/processing` | Protected | 9-Stage AI Processing Pipeline & logs |
| `/settings` | Protected | Profile, quota & notification preferences |

### Redux Slices

- **`authSlice`**: User session, JWT token, login/register thunks, and processing credits.
- **`videoSlice`**: Uploaded videos list, active selection, upload progress, and delete actions.
- **`clipSlice`**: Generated clips, search query, category filter, minimum viral score, and sorting.
- **`editorSlice`**: Active clip, start/end trim timestamps, playback state, aspect ratio, subtitle preset, and export settings.
- **`projectSlice`**: Video projects list and active project selection.
- **`uiSlice`**: Sidebar collapse state, mobile navigation drawer, and upload modal state.

---

## Backend API Notes

- All API calls go through `src/services/api.js` (configured via `VITE_API_BASE_URL`, defaulting to `http://localhost:4000/api`) with automatic Bearer token attachment.
- When the backend server is offline, service methods fall back to demo fixtures in `src/data/` so the UI and Storybook can be developed and tested independently.
