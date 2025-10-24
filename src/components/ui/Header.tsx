import {
  Search,
  Calendar,
  Plus,
  MoreHorizontal,
  LayoutGrid,
} from "lucide-react";
import userIcon3 from "../../../public/user-icon-3.png";
import { NotificationsIcon } from "../../../public/icons/NotificationsIcon";

interface HeaderProps {
  darkMode: boolean;
  date: string;
}

export function Header({ darkMode, date }: HeaderProps) {
  return (
    <div
      className={`${
        darkMode ? "bg-[#292B31] border-gray-700" : "bg-white border-gray-200"
      } px-8 py-4`}
    >
      <div className="flex items-center justify-between mb-4">
        <h1
          className={`text-xl font-semibold ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Welcome back, Vincent 👋
        </h1>
        <div className="flex items-center gap-4">
          <button
            className={
              darkMode
                ? "text-gray-400 hover:text-gray-300"
                : "text-gray-600 hover:text-gray-700"
            }
          >
            <Search size={20} />
          </button>
          <NotificationsIcon darkMode={darkMode} />
          <button
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
              darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
            }`}
          >
            <Calendar
              size={16}
              className={darkMode ? "text-gray-400" : "text-gray-600"}
            />
            <span
              className={`text-sm ${
                darkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              {date}
            </span>
          </button>
          <img
            src={userIcon3.src}
            alt="User"
            className="w-8 h-8 object-cover rounded-full"
          />
        </div>
      </div>
      <div className="text-white">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between px-6 h-full w-full">
          {/* Left side - View tabs */}
          <div className="flex items-center gap-1">
            {/* Active Board view button with bottom border */}
            <button
              className={`relative flex items-center gap-2 px-3 py-3 ${
                darkMode ? "text-[#FFFFFF]" : "text-[#1C1D22]"
              } rounded-t-lg`}
            >
              <LayoutGrid size={16} />
              <span className="text-sm font-medium">Board view</span>
              {/* Active indicator - bottom border */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                  darkMode ? "bg-[#FFFFFF]" : "bg-[#1C1D22]"
                }`}
              />
            </button>

            {/* Add view button */}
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
              <span className="text-sm font-medium">Add view</span>
            </button>
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center gap-4">
            <button
              className={`text-base font-semibold ${
                darkMode ? "text-[#FFFFFF]" : "text-[#1C1D22]"
              } transition-colors`}
            >
              Filter
            </button>

            <button
              className={`text-base font-semibold ${
                darkMode ? "text-[#FFFFFF80]" : "text-[#1C1D2280]"
              } transition-colors`}
            >
              Sort
            </button>

            <button
              className={`${
                darkMode ? "border-[#FFFFFF1A]" : "border-[#1C1D221A]"
              } border-2 rounded-full p-1 text-gray-300 hover:text-white transition-colors`}
            >
              <MoreHorizontal size={20} />
            </button>

            <button
              className={`flex items-center gap-2 px-4 py-2 ${
                darkMode
                  ? "bg-[#4B69FF] hover:bg-[#4B69FF]"
                  : "bg-[#1C1D22] hover:bg-[#1C1D22]"
              }  text-white text-sm font-medium rounded-[19px] transition-colors`}
            >
              New template
            </button>
          </div>
        </div>

        {/* Bottom border */}
        <div className="h-px bg-[#3A3B40]" />
      </div>
    </div>
  );
}
