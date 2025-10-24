export interface Task {
  id: number;
  title: string;
  project: string;
  status: "To do" | "In progress" | "Done";
  progress: number;
  date: string;
  comments: number;
  attachments: number;
  assignees: number;
}
