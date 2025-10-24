"use client";

import { useState } from "react";
import { Sidebar } from "./ui/Sidebar";
import { Header } from "./ui/Header";
import { Board } from "./ui/Board";
import { Task } from "@/types/task";

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Design new ui presentation",
    project: "Dribble marketing",
    status: "To do",
    progress: 7,
    date: "24 Aug 2022",
    comments: 7,
    attachments: 2,
    assignees: 1,
  },
  {
    id: 2,
    title: "Add more ui/ux mockups",
    project: "Pinterest promotion",
    status: "To do",
    progress: 4,
    date: "25 Aug 2022",
    comments: 0,
    attachments: 0,
    assignees: 2,
  },
  {
    id: 3,
    title: "Design few mobile screens",
    project: "Dropbox mobile app",
    status: "To do",
    progress: 3,
    date: "26 Aug 2022",
    comments: 6,
    attachments: 4,
    assignees: 1,
  },
  {
    id: 4,
    title: "Create a tweet and promote",
    project: "Twitter marketing",
    status: "To do",
    progress: 2,
    date: "27 Aug 2022",
    comments: 0,
    attachments: 0,
    assignees: 2,
  },
  {
    id: 5,
    title: "Design system update",
    project: "Oreo website project",
    status: "In progress",
    progress: 3,
    date: "12 Nov 2022",
    comments: 0,
    attachments: 0,
    assignees: 2,
  },
  {
    id: 6,
    title: "Create brand guideline",
    project: "Oreo branding project",
    status: "In progress",
    progress: 7,
    date: "13 Nov 2022",
    comments: 2,
    attachments: 13,
    assignees: 1,
  },
  {
    id: 7,
    title: "Create wireframe for ios app",
    project: "Oreo ios app project",
    status: "In progress",
    progress: 4,
    date: "14 Nov 2022",
    comments: 0,
    attachments: 0,
    assignees: 2,
  },
  {
    id: 8,
    title: "Create ui kit for layout",
    project: "Crypto mobile app",
    status: "In progress",
    progress: 3,
    date: "15 Nov 2022",
    comments: 23,
    attachments: 12,
    assignees: 1,
  },
  {
    id: 9,
    title: "Add product to the market",
    project: "UIB marketplace",
    status: "Done",
    progress: 10,
    date: "6 Jan 2022",
    comments: 1,
    attachments: 5,
    assignees: 1,
  },
  {
    id: 10,
    title: "Launch product promotion",
    project: "Kickstarter campaign",
    status: "Done",
    progress: 10,
    date: "7 Jan 2022",
    comments: 17,
    attachments: 3,
    assignees: 1,
  },
  {
    id: 11,
    title: "Make twitter banner",
    project: "Twitter marketing",
    status: "Done",
    progress: 10,
    date: "8 Jan 2022",
    comments: 0,
    attachments: 0,
    assignees: 2,
  },
];

export default function TodoApp() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedProject, setSelectedProject] = useState("Design system");
  const [expandedSections, setExpandedSections] = useState({
    projects: true,
    tasks: true,
  });
  const [tasks, setTasks] = useState(initialTasks);
  const [date] = useState("19 May 2022");

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const updateTaskStatus = (status: string, taskId: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: status as Task["status"] }
          : task
      )
    );
  };

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-[#292B31]" : "bg-gray-50"
      } transition-colors duration-200`}
    >
      <div className="flex h-screen relative z-10">
        <Sidebar
          darkMode={darkMode}
          selectedProject={selectedProject}
          expandedSections={expandedSections}
          tasks={tasks}
          onToggleSection={toggleSection}
          onSelectProject={setSelectedProject}
          onToggleDarkMode={setDarkMode}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header darkMode={darkMode} date={date} />
          <Board
            tasks={tasks}
            darkMode={darkMode}
            onTaskDrop={updateTaskStatus}
          />
        </div>
      </div>
    </div>
  );
}
