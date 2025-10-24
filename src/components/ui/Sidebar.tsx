import React from "react";
import { ChevronRight, ChevronDown, Sun, Moon, Plus } from "lucide-react";
import { Task } from "@/types/task";
import { getTasksByStatus } from "@/lib/utils";

// sidebar icons
import { indicatorIcons as IndicatorIcons } from "../../../public/icons/indicatorIcons";
import { appIcon } from "../../../public/icons/appIcon";
import { dashboardIcon } from "../../../public/icons/dashboardIcon";
import { userIcon } from "../../../public/icons/userIcon";
import { calendarIcon } from "../../../public/icons/calendarIcon";
import { statsIcon } from "../../../public/icons/statsIcon";
import { uploadIcon } from "../../../public/icons/uploadIcon";
import { multiGlassIcon } from "../../../public/icons/multiGlassIcon";
import { settingsIcon } from "../../../public/icons/settingsIcon";

type ExpandedSections = {
  projects: boolean;
  tasks: boolean;
};

interface SidebarProps {
  darkMode: boolean;
  selectedProject: string;
  expandedSections: ExpandedSections;
  tasks: Task[];
  onToggleSection: (section: keyof ExpandedSections) => void;
  onSelectProject: (project: string) => void;
  onToggleDarkMode: (dark: boolean) => void;
}

export function Sidebar({
  darkMode,
  selectedProject,
  expandedSections,
  tasks,
  onToggleSection,
  onSelectProject,
  onToggleDarkMode,
}: SidebarProps) {
  const todoCount = getTasksByStatus(tasks, "To do").length;
  const inProgressCount = getTasksByStatus(tasks, "In progress").length;
  const doneCount = getTasksByStatus(tasks, "Done").length;
  const totalTasks = tasks.length;

  // Dynamic line color for consistency
  const lineColor = darkMode ? "#4B5563" : "#D1D5DB"; // gray-600 / gray-300

  // Custom styles for tree lines (dynamic for color)
  const treeStyles = `
    .vertical-line {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 1px;
    }
    .horizontal-branch::before {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 0.75rem;
      height: 1px;
      background-color: ${lineColor};
      opacity: 0.6;
    }
    .tree-item {
      position: relative;
    }
  `;

  return (
    <>
      <style>{treeStyles}</style>
      <div className="flex h-full">
        {/* Left Icon Column */}
        <div className={`w-16 flex flex-col bg-[#1C1D22]`}>
          {/* Three Dots Logo */}
          <div className="p-4 flex items-center justify-center">
            <IndicatorIcons />
          </div>

          {/* Navigation Icons */}
          <div className="flex-1 px-3 py-2 space-y-3">
            {[
              { icon: appIcon, active: false },
              { icon: dashboardIcon, active: true },
              { icon: userIcon, active: false },
              { icon: calendarIcon, active: false },
              { icon: statsIcon, active: false },
              { icon: uploadIcon, active: false },
              { icon: multiGlassIcon, active: false },
              { icon: settingsIcon, active: false },
            ].map((item, i) => (
              <button
                key={i}
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-base transition-colors ${
                  item.active
                    ? "bg-gray-700 text-white"
                    : "text-gray-500 hover:bg-gray-800 hover:text-gray-300"
                }`}
              >
                {typeof item.icon === "function" ? (
                  React.createElement(item.icon, { size: 16 })
                ) : typeof item.icon === "string" ? (
                  <img src={item.icon} alt="" className="w-4 h-4" />
                ) : (
                  item.icon
                )}
              </button>
            ))}
          </div>

          {/* Bottom Icon */}
          <div className="p-3">
            <button className="w-10 h-10 rounded-lg flex items-center justify-center text-base text-gray-500 hover:bg-gray-800 hover:text-gray-300">
              ⎋
            </button>
          </div>
        </div>

        {/* Right Content Area */}
        <div
          className={`w-56 flex-1 flex flex-col ${
            darkMode ? "bg-[#222327]" : "bg-gray-50"
          }`}
        >
          <div
            className={`flex justify-between items-center p-6 text-3xl font-bold ${
              darkMode ? "text-[#FFFFFF]" : "text-[#1C1D22]"
            }`}
          >
            <h1>Projects</h1>
            <button
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                darkMode
                  ? "bg-[#FFFFFF14] text-[#FFFFFF]"
                  : "bg-[#1C1D2214] text-[#1C1D22]"
              }`}
            >
              <Plus size={18} />
            </button>
          </div>
          {/* Team Section */}
          <div className="px-4 pt-6 pb-2">
            <button
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                darkMode ? "hover:bg-gray-700/50" : "hover:bg-gray-200"
              }`}
            >
              <span
                className={`text-sm font-medium ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Team
              </span>
              <ChevronRight
                size={16}
                className={darkMode ? "text-gray-500" : "text-gray-400"}
              />
            </button>
          </div>

          {/* Projects Section */}
          <div className="px-4 pt-2 flex-1 overflow-y-auto scrollbar-hide hover:scrollbar-thin">
            <button
              onClick={() => onToggleSection("projects")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors ${
                darkMode ? "hover:bg-gray-700/50" : "hover:bg-gray-200"
              }`}
            >
              <span
                className={`text-sm font-semibold ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Projects
              </span>
              {expandedSections.projects ? (
                <ChevronDown
                  size={16}
                  className={darkMode ? "text-gray-400" : "text-gray-500"}
                />
              ) : (
                <ChevronRight
                  size={16}
                  className={darkMode ? "text-gray-400" : "text-gray-500"}
                />
              )}
            </button>

            {expandedSections.projects && (
              <div className="mt-1 space-y-0.5 pl-3 relative">
                {/* Vertical line: full height, positioned at the start of the indented area */}
                <div
                  className={`vertical-line ${
                    darkMode ? "bg-gray-600" : "bg-gray-300"
                  }`}
                />

                <div className="tree-item text-xs px-3 py-2">
                  <span
                    className={`${
                      darkMode ? "text-gray-500" : "text-gray-400"
                    }`}
                  >
                    All projects (3)
                  </span>
                </div>

                {["Design system", "User flow", "Ux research"].map(
                  (project) => (
                    <button
                      key={project}
                      onClick={() => onSelectProject(project)}
                      className={`w-full text-left py-2 rounded-lg text-sm transition-colors horizontal-branch tree-item ${
                        selectedProject === project
                          ? darkMode
                            ? "px-3 bg-gray-700 text-white font-medium"
                            : "px-3 bg-gray-200 text-gray-900 font-medium"
                          : darkMode
                          ? "px-3 text-gray-400 hover:bg-gray-700/50 hover:text-gray-300"
                          : "px-3 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {project}
                    </button>
                  )
                )}
              </div>
            )}

            {/* Tasks Section */}
            <button
              onClick={() => onToggleSection("tasks")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg mt-6 transition-colors ${
                darkMode ? "hover:bg-gray-700/50" : "hover:bg-gray-200"
              }`}
            >
              <span
                className={`text-sm font-semibold ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                Tasks
              </span>
              {expandedSections.tasks ? (
                <ChevronDown
                  size={16}
                  className={darkMode ? "text-gray-400" : "text-gray-500"}
                />
              ) : (
                <ChevronRight
                  size={16}
                  className={darkMode ? "text-gray-400" : "text-gray-500"}
                />
              )}
            </button>

            {expandedSections.tasks && (
              <div className="mt-1 space-y-0.5 pl-3 relative">
                {/* Vertical line */}
                <div
                  className={`vertical-line ${
                    darkMode ? "bg-gray-600" : "bg-gray-300"
                  }`}
                />

                {/* All tasks summary – no horizontal branch */}
                <div className="tree-item text-xs px-3 py-2">
                  <span
                    className={`${
                      darkMode ? "text-gray-500" : "text-gray-400"
                    }`}
                  >
                    All tasks ({totalTasks})
                  </span>
                </div>

                {/* Task status items – with horizontal branch */}
                {[
                  { label: "To do", count: todoCount },
                  { label: "In progress", count: inProgressCount },
                  { label: "Done", count: doneCount },
                ].map((item) => (
                  <button
                    key={item.label}
                    className={`w-full text-left py-2 rounded-lg text-sm transition-colors horizontal-branch tree-item ${
                      darkMode
                        ? "px-3 text-gray-400 hover:bg-gray-700/50 hover:text-gray-300"
                        : "px-3 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {item.label} ({item.count})
                  </button>
                ))}
              </div>
            )}

            {/* Reminders and Messengers */}
            <button
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg mt-6 transition-colors ${
                darkMode ? "hover:bg-gray-700/50" : "hover:bg-gray-200"
              }`}
            >
              <span
                className={`text-sm font-medium ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Reminders
              </span>
              <ChevronRight
                size={16}
                className={darkMode ? "text-gray-500" : "text-gray-400"}
              />
            </button>

            <button
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg mt-2 transition-colors ${
                darkMode ? "hover:bg-gray-700/50" : "hover:bg-gray-200"
              }`}
            >
              <span
                className={`text-sm font-medium ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Messengers
              </span>
              <ChevronRight
                size={16}
                className={darkMode ? "text-gray-500" : "text-gray-400"}
              />
            </button>
          </div>

          {/* Theme Toggle */}
          <div className="p-4">
            <div
              className={`flex items-center gap-2 p-1 rounded-[22px] ${
                darkMode ? "bg-[#FFFFFF0A]" : "bg-[#1C1D220A]"
              }`}
            >
              <button
                onClick={() => onToggleDarkMode(false)}
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-[18px] text-sm font-medium transition-colors ${
                  !darkMode
                    ? "bg-white text-[#1C1D22] shadow-[0px_8px_6px_0_rgba(0,0,0,0.1)]"
                    : "text-[#FFFFFF80]"
                }`}
              >
                <Sun size={14} />
                Light
              </button>
              <button
                onClick={() => onToggleDarkMode(true)}
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-[18px] text-sm font-medium transition-colors ${
                  darkMode
                    ? "bg-[#1C1D2229] text-white shadow-[6px_8px_6px_0_rgba(0,0,0,0.25)]"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Moon size={14} />
                Dark
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
