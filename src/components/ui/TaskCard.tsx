"use client";

import React from "react";
import { MessageSquare, Paperclip, User, MoreHorizontal } from "lucide-react";
import { Task } from "@/types/task";
import { getProgressColor } from "@/lib/utils";
import { SmallProgressCube } from "../3d/SmallProgressCube";

import userIcon1 from "../../../public/user-icon-1.png";
import userIcon2 from "../../../public/user-icon-2.png";

interface TaskCardProps {
  task: Task;
  darkMode: boolean;
}

export function TaskCard({ task, darkMode }: TaskCardProps) {
  const progressColor = getProgressColor(task.progress);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData("text/plain", task.id.toString());
  };

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    // Optional: reset any visual feedback
  };

  const icons = [userIcon1, userIcon2];
  const displayAssignees = Math.min(task.assignees, 2);

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`${
        darkMode ? "bg-[#292B31]" : "bg-white"
      } rounded-lg p-4 mb-3 border cursor-grab active:cursor-grabbing hover:opacity-80 transition-opacity ${
        darkMode ? "border-[#292B31]" : "border-gray-200"
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <h3
          className={`font-medium text-sm ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          {task.title}
        </h3>

        <button
          className={`${
            darkMode ? "border-[#FFFFFF1A]" : "border-[#1C1D221A]"
          } border-2 rounded-full p-1 text-gray-300 hover:text-white transition-colors`}
        >
          <MoreHorizontal size={20} />
        </button>
      </div>

      <p
        className={`text-xs mb-3 ${
          darkMode ? "text-gray-400" : "text-gray-600"
        }`}
      >
        {task.project}
      </p>

      <div className="mb-3">
        <div className="flex justify-between items-center mb-1">
          <span
            className={`text-xs ${
              darkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Progress
          </span>
          <span
            className={`text-xs font-medium ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            {task.progress}/10
          </span>
        </div>
        <div
          className={`w-full h-1 rounded-full ${
            darkMode ? "bg-gray-700" : "bg-gray-200"
          }`}
        >
          <div
            className={`h-1 rounded-full ${progressColor}`}
            style={{ width: `${task.progress * 10}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span
          className={`text-sm py-2 px-4 font-semibold rounded-[17px] text-nowrap ${
            darkMode
              ? "bg-[#FFFFFF0F] text-[#989CAA]"
              : "bg-[#888DA71A] text-[#888DA7]"
          }`}
        >
          {task.date}
        </span>
        <div className="flex items-center gap-3">
          {task.comments > 0 && (
            <div className="flex items-center gap-1">
              <MessageSquare
                size={14}
                className={darkMode ? "text-gray-400" : "text-gray-500"}
              />
              <span
                className={`text-xs ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {task.comments}
              </span>
            </div>
          )}
          {task.attachments > 0 && (
            <div className="flex items-center gap-1">
              <Paperclip
                size={14}
                className={darkMode ? "text-gray-400" : "text-gray-500"}
              />
              <span
                className={`text-xs ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {task.attachments}
              </span>
            </div>
          )}
          <div className="flex -space-x-2">
            {[...Array(displayAssignees)].map((_, i) => (
              <div
                key={i}
                className={`w-6 h-6 rounded-full ${
                  darkMode ? "bg-gray-600" : "bg-gray-300"
                } border-2 ${
                  darkMode ? "border-gray-800" : "border-white"
                } flex items-center justify-center`}
              >
                <img
                  src={icons[i % icons.length].src}
                  alt="User"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            ))}
            {task.assignees > 1 && (
              <div
                className={`w-6 h-6 rounded-full ${
                  darkMode ? "bg-gray-700" : "bg-gray-200"
                } border-2 ${
                  darkMode ? "border-gray-800" : "border-white"
                } flex items-center justify-center text-xs ${
                  darkMode ? "text-gray-300" : "text-gray-600"
                }`}
              >
                +{task.assignees}
              </div>
            )}
          </div>

          <div className="shrink-0">
            <SmallProgressCube progress={task.progress} />
          </div>
        </div>
      </div>
    </div>
  );
}
