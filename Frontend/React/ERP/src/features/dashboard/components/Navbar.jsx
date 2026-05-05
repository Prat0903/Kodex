import React from "react";
import { NavLink, useNavigate } from "react-router";
import { storage } from "../../../utils/localStorage";
import { useAuthContext } from "../../../shared/hooks/useContextData";

const Navbar = () => {
  let { setLoggedInAdmin } = useAuthContext();
  let navigate = useNavigate();

  return (
    <div className="w-55 min-h-screen bg-white border-r border-gray-200 flex flex-col py-5 px-4 shrink-0 relative">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Logo */}
        <div>
          <div className="flex items-center gap-2.5 px-2 mb-8">
            <div className="w-9 h-9 bg-[#1a2340] rounded-lg flex items-center justify-center shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="3"
                  width="7"
                  height="7"
                  rx="1"
                  fill="white"
                  opacity="0.9"
                />
                <rect
                  x="14"
                  y="3"
                  width="7"
                  height="7"
                  rx="1"
                  fill="white"
                  opacity="0.6"
                />
                <rect
                  x="3"
                  y="14"
                  width="7"
                  height="7"
                  rx="1"
                  fill="white"
                  opacity="0.6"
                />
                <rect
                  x="14"
                  y="14"
                  width="7"
                  height="7"
                  rx="1"
                  fill="white"
                  opacity="0.9"
                />
              </svg>
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#1a2340] leading-tight">
                Enterprise Core
              </p>
              <p className="text-[10px] text-[#8a9ab8] font-medium tracking-wide uppercase leading-tight">
                Global Operations
              </p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col gap-1">
            <NavLink
              to="/dashboard"
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600 border-l-[3px] border-blue-600 pl-2.25"
                    : "text-[#4a5568] hover:bg-gray-100 hover:text-[#1a2340]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <svg
                    className={`w-4.5 h-4.5 shrink-0 ${isActive ? "text-blue-600" : "text-[#8a9ab8]"}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                  Dashboard
                </>
              )}
            </NavLink>

            <NavLink
              to="/dashboard/employee"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600 border-l-[3px] border-blue-600 pl-2.25"
                    : "text-[#4a5568] hover:bg-gray-100 hover:text-[#1a2340]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <svg
                    className={`w-4.5 h-4.5 shrink-0 ${isActive ? "text-blue-600" : "text-[#8a9ab8]"}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  Employee
                </>
              )}
            </NavLink>

            <NavLink
              to="/dashboard/registration"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600 border-l-[3px] border-blue-600 pl-2.25"
                    : "text-[#4a5568] hover:bg-gray-100 hover:text-[#1a2340]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <svg
                    className={`w-4.5 h-4.5 shrink-0 ${isActive ? "text-blue-600" : "text-[#8a9ab8]"}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  </svg>
                  Registration
                </>
              )}
            </NavLink>

            <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium text-[#4a5568] hover:bg-gray-100 hover:text-[#1a2340] cursor-pointer transition-colors">
              <svg
                className="w-4.5 h-4.5 shrink-0 text-[#8a9ab8]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
              </svg>
              Admin Console
            </div>
          </nav>
        </div>
      </div>

      {/* Fixed Logout Button at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-gray-200 bg-white p-4">
        <button
          onClick={() => {
            storage.remove("loggedin admin");
            setLoggedInAdmin(null);
            navigate("/");
          }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium text-[#4a5568] hover:bg-red-50 hover:text-red-500 transition-colors w-full"
        >
          <svg
            className="w-4.5 h-4.5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
