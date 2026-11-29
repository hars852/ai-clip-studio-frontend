import type { Meta, StoryObj } from "@storybook/react-vite";
import { Table } from "./Table";
import { Badge } from "../Badge";

interface JobRow extends Record<string, unknown> {
  id: string;
  project: string;
  duration: string;
  clips: number;
  status: "ready" | "processing" | "failed";
}

const sampleData: JobRow[] = [
  { id: "job_1", project: "YC Podcast - $10M ARR", duration: "42:15", clips: 5, status: "ready" },
  { id: "job_2", project: "AI Engineering Keynote", duration: "28:10", clips: 4, status: "processing" },
  { id: "job_3", project: "Corrupt Demo Upload", duration: "00:00", clips: 0, status: "failed" },
];

const meta = {
  title: "UI/Table",
  component: Table,
  tags: ["autodocs"],
  args: {
    columns: [],
    data: [],
    rowKey: (r) => String(r.id),
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Table<JobRow>
      rowKey={(row) => row.id}
      data={sampleData}
      onSort={() => {}}
      columns={[
        { key: "project", header: "Project Title", sortable: true },
        { key: "duration", header: "Duration" },
        { key: "clips", header: "Clips", align: "center" },
        {
          key: "status",
          header: "Status",
          render: (row) => (
            <Badge
              variant={
                row.status === "ready"
                  ? "success"
                  : row.status === "processing"
                  ? "info"
                  : "danger"
              }
              size="xs"
            >
              {row.status}
            </Badge>
          ),
        },
      ]}
    />
  ),
};

export const Loading: Story = {
  render: () => (
    <Table<JobRow>
      loading
      rowKey={(row) => row.id}
      data={[]}
      columns={[
        { key: "project", header: "Project Title" },
        { key: "duration", header: "Duration" },
        { key: "status", header: "Status" },
      ]}
    />
  ),
};

export const Empty: Story = {
  render: () => (
    <Table<JobRow>
      rowKey={(row) => row.id}
      data={[]}
      emptyMessage="No processing jobs found."
      columns={[
        { key: "project", header: "Project Title" },
        { key: "duration", header: "Duration" },
        { key: "status", header: "Status" },
      ]}
    />
  ),
};
