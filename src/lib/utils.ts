import { Task } from "@/types/task";

export const getProgressColor = (progress: number): string => {
  if (progress <= 3) return "bg-red-500";
  if (progress <= 7) return "bg-orange-500";
  return "bg-green-500";
};

export const getTasksByStatus = (
  tasks: Task[],
  status: Task["status"]
): Task[] => {
  return tasks.filter((task) => task.status === status);
};
