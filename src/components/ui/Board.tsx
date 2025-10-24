"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { Task } from "@/types/task";
import { TaskCard } from "./TaskCard";
import { getTasksByStatus } from "@/lib/utils";

interface BoardProps {
  tasks: Task[];
  darkMode: boolean;
  onTaskDrop: (status: string, taskId: number) => void;
}

interface ColumnProps {
  status: Task["status"];
  tasks: Task[];
  darkMode: boolean;
  onTaskDrop: (status: string, taskId: number) => void;
  showEmptyMessage?: boolean;
}

function Column({
  status,
  tasks: columnTasks,
  darkMode,
  onTaskDrop,
  showEmptyMessage = false,
}: ColumnProps) {
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const count = columnTasks.length;

  const shouldCenter =
    columnTasks.length === 0 && (showEmptyMessage || status === "Done");
  const shouldShowMessage =
    (showEmptyMessage && columnTasks.length === 0) || status === "Done";

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const taskId = parseInt(e.dataTransfer.getData("text/plain"));
    onTaskDrop(status, taskId);
    setIsDraggingOver(false);
  };

  const borderClasses = `border-2 border-dashed border-[#1C1D2214] rounded-lg p-4 ${
    darkMode ? "border-[#FFFFFF1A]" : "border-[#1C1D2214]"
  } ${
    isDraggingOver
      ? darkMode
        ? "border-blue-500 bg-blue-900/20"
        : "border-blue-500 bg-blue-50"
      : ""
  } ${darkMode ? "bg-[#24262C]" : ""}`;

  const dropZone = (
    <div
      className={`flex-1 overflow-y-auto space-y-3 scrollbar-hide hover:scrollbar-thin ${
        shouldCenter ? "flex items-center justify-center" : ""
      }`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {columnTasks.map((task) => (
        <TaskCard key={task.id} task={task} darkMode={darkMode} />
      ))}
      {shouldShowMessage && (
        <div
          className={`flex justify-center items-center border-2 border-dashed ${
            darkMode ? "border-[#FFFFFF1A]" : "border-[#1C1D2214]"
          }  rounded-[12px] h-[178px]`}
        >
          <p
            className={`text-base font-semibold ${
              darkMode ? "text-[#FFFFFF80]" : "text-[#1C1D2280]"
            }`}
          >
            Drag your task here...
          </p>
        </div>
      )}
    </div>
  );

  return (
    <div className={`flex flex-col w-80 ${borderClasses}`}>
      <div className="flex items-center justify-between mb-4">
        <h2
          className={`font-medium ${
            darkMode ? "text-gray-300" : "text-gray-700"
          }`}
        >
          {status} ({count})
        </h2>
        <button className="flex items-center gap-2 px-3 py-3 text-gray-400 rounded-lg transition-colors">
          <button
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
              darkMode
                ? "bg-[#FFFFFF14] text-[#FFFFFF]"
                : "bg-[#1C1D2214] text-[#1C1D22]"
            }`}
          >
            <Plus size={16} />
          </button>
          <span
            className={`text-sm font-medium ${
              darkMode ? "text-[#FFFFFF]" : "text-[#1C1D22]"
            }`}
          >
            Add new task
          </span>
        </button>
      </div>
      {dropZone}
    </div>
  );
}

export function Board({ tasks, darkMode, onTaskDrop }: BoardProps) {
  const statuses: Task["status"][] = ["To do", "In progress", "Done"];

  return (
    <div className="flex-1 overflow-x-auto overflow-y-hidden">
      <div className="flex h-full p-6 gap-6 min-w-max">
        {statuses.map((status) => {
          const statusTasks = getTasksByStatus(tasks, status);
          return (
            <Column
              key={status}
              status={status}
              tasks={statusTasks}
              darkMode={darkMode}
              onTaskDrop={onTaskDrop}
            />
          );
        })}
      </div>
    </div>
  );
}
