import React from "react";

const employees = [
  {
    id: 1,
    name: "Marcus Sterling",
    email: "marcus.s@nexuserp.com",
    role: "Senior Solutions Architect",
    department: "Engineering",
    status: "ACTIVE",
    avatar: "https://i.pravatar.cc/40?img=11",
  },
  {
    id: 2,
    name: "Elena Rodriguez",
    email: "elena.r@nexuserp.com",
    role: "Global HR Lead",
    department: "Human Resources",
    status: "ACTIVE",
    avatar: "https://i.pravatar.cc/40?img=47",
  },
  {
    id: 3,
    name: "James Thorne",
    email: "j.thorne@nexuserp.com",
    role: "DevOps Engineer",
    department: "Engineering",
    status: "ON LEAVE",
    avatar: null,
    initials: "JT",
  },
  {
    id: 4,
    name: "Aria Montgomery",
    email: "aria.m@nexuserp.com",
    role: "Head of Design",
    department: "Creative",
    status: "ACTIVE",
    avatar: "https://i.pravatar.cc/40?img=45",
  },
  {
    id: 5,
    name: "David Chen",
    email: "d.chen@nexuserp.com",
    role: "Financial Analyst",
    department: "Finance",
    status: "REMOTE",
    avatar: "https://i.pravatar.cc/40?img=53",
  },
];

const statusStyles = {
  ACTIVE: "text-green-600 bg-green-50 border border-green-200",
  "ON LEAVE": "text-blue-400 bg-blue-50 border border-blue-200",
  REMOTE: "text-gray-500 bg-gray-100 border border-gray-300",
};

const HomePage = () => {
  return (
    <div className="flex-1 bg-gray-50 min-h-screen">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-3.5 flex items-center justify-between sticky top-0 z-10">
        <h1 className="text-[20px] font-bold text-[#1a2340] tracking-tight">
          Nexus ERP
        </h1>

        {/* Search */}
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3.5 py-2 w-[320px]">
          <svg
            className="w-4 h-4 text-gray-400 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search employees, files, or tasks..."
            className="bg-transparent text-[13px] text-gray-500 outline-none w-full placeholder:text-gray-400"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Icons */}
          <div className="flex items-center gap-3 text-gray-400">
            <button className="hover:text-gray-600 transition-colors">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
            <button className="hover:text-gray-600 transition-colors">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
              </svg>
            </button>
            <button className="hover:text-gray-600 transition-colors">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <path d="M12 17h.01" />
              </svg>
            </button>
          </div>

          {/* User */}
          <div className="flex items-center gap-2.5 pl-4 border-l border-gray-200">
            <div className="text-right">
              <p className="text-[13px] font-semibold text-[#1a2340] leading-tight">
                Sarah Jenkins
              </p>
              <p className="text-[11px] text-gray-400 leading-tight">
                HR Director
              </p>
            </div>
            <div className="w-9 h-9 rounded-full bg-blue-100 overflow-hidden">
              <img
                src="https://i.pravatar.cc/36?img=32"
                alt="Sarah Jenkins"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-8 py-7">
        {/* Page Title Row */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-[20px] font-bold text-[#1a2340] mb-0.5">
              Personnel Directory
            </h2>
            <p className="text-[13.5px] text-gray-500">
              Manage 1,284 employees across 12 global locations.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg text-[13.5px] font-medium text-[#1a2340] hover:bg-gray-50 transition-colors">
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Export
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-[#1a2340] text-white rounded-lg text-[13.5px] font-semibold hover:bg-[#232e52] transition-colors">
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Employee
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-7">
          {/* Total Workforce */}
          <div className="bg-white rounded-xl border border-gray-200 px-6 py-5 flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold text-gray-400 tracking-widest uppercase mb-3">
                Total Workforce
              </p>
              <p className="text-[32px] font-bold text-[#1a2340] leading-none mb-1.5">
                1,284
              </p>
              <p className="text-[12.5px] text-green-500 font-medium flex items-center gap-1">
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
                +12% from last month
              </p>
            </div>
            <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
              <svg
                className="w-5 h-5 text-blue-500"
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
            </div>
          </div>

          {/* Active Now */}
          <div className="bg-white rounded-xl border border-gray-200 px-6 py-5 flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold text-gray-400 tracking-widest uppercase mb-3">
                Active Now
              </p>
              <p className="text-[32px] font-bold text-[#1a2340] leading-none mb-1.5">
                892
              </p>
              <p className="text-[12.5px] text-gray-400">
                Across all time zones
              </p>
            </div>
            <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center">
              <svg
                className="w-5 h-5 text-green-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
          </div>

          {/* Quarterly Growth */}
          <div className="bg-[#1a2340] rounded-xl px-6 py-5">
            <p className="text-[11px] font-semibold text-gray-400 tracking-widest uppercase mb-3">
              Quarterly Growth
            </p>
            <p className="text-[22px] font-bold text-white leading-tight mb-1.5">
              Target Met: 94%
            </p>
            <p className="text-[12.5px] text-gray-400 leading-snug">
              Recruitment is tracking ahead of the Q3 scaling roadmap.
            </p>
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-[13px] font-medium text-[#1a2340] bg-white hover:bg-gray-50 transition-colors">
              <svg
                className="w-4 h-4 text-gray-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="8" y1="12" x2="16" y2="12" />
                <line x1="11" y1="18" x2="13" y2="18" />
              </svg>
              Filter by Department
            </button>

            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-[13px] font-medium text-[#1a2340] bg-white hover:bg-gray-50 transition-colors">
              Role: All
              <svg
                className="w-3.5 h-3.5 text-gray-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-[13px] font-medium text-[#1a2340] bg-white hover:bg-gray-50 transition-colors">
              Status: Active
              <svg
                className="w-3.5 h-3.5 text-gray-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </div>
          <p className="text-[13px] text-gray-400">
            Showing 1–10 of 1,284 results
          </p>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[40px_2fr_2fr_1.5fr_1fr_1fr] items-center px-5 py-3 border-b border-gray-100 bg-gray-50">
            <input type="checkbox" className="w-4 h-4 accent-[#1a2340]" />
            <p className="text-[11px] font-semibold text-gray-400 tracking-widest uppercase">
              Name
            </p>
            <p className="text-[11px] font-semibold text-gray-400 tracking-widest uppercase">
              Role
            </p>
            <p className="text-[11px] font-semibold text-gray-400 tracking-widest uppercase">
              Department
            </p>
            <p className="text-[11px] font-semibold text-gray-400 tracking-widest uppercase">
              Status
            </p>
            <p className="text-[11px] font-semibold text-gray-400 tracking-widest uppercase">
              Actions
            </p>
          </div>

          {/* Table Rows */}
          {employees.map((emp, i) => (
            <div
              key={emp.id}
              className={`grid grid-cols-[40px_2fr_2fr_1.5fr_1fr_1fr] items-center px-5 py-4 ${
                i !== employees.length - 1 ? "border-b border-gray-100" : ""
              } hover:bg-gray-50 transition-colors`}
            >
              {/* Checkbox */}
              <input type="checkbox" className="w-4 h-4 accent-[#1a2340]" />

              {/* Name */}
              <div className="flex items-center gap-3">
                {emp.avatar ? (
                  <img
                    src={emp.avatar}
                    alt={emp.name}
                    className="w-9 h-9 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <span className="text-[12px] font-bold text-blue-600">
                      {emp.initials}
                    </span>
                  </div>
                )}
                <div>
                  <p className="text-[13.5px] font-semibold text-[#1a2340]">
                    {emp.name}
                  </p>
                  <p className="text-[12px] text-gray-400">{emp.email}</p>
                </div>
              </div>

              {/* Role */}
              <p className="text-[13.5px] text-gray-600">{emp.role}</p>

              {/* Department */}
              <p className="text-[13.5px] text-gray-600">{emp.department}</p>

              {/* Status */}
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide w-fit ${statusStyles[emp.status]}`}
              >
                {emp.status}
              </span>

              {/* Actions */}
              <div className="flex items-center gap-3">
                <button className="text-gray-400 hover:text-blue-500 transition-colors">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <button className="text-gray-400 hover:text-red-500 transition-colors">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6M14 11v6" />
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                  </svg>
                </button>
              </div>
            </div>
          ))}

          {/* Pagination */}
          <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100">
            <p className="text-[13px] text-gray-500">
              Page <span className="font-semibold text-[#1a2340]">1</span> of
              129
            </p>
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-[13px] font-medium text-[#1a2340] bg-white hover:bg-gray-50 transition-colors">
                Previous
              </button>
              <button className="px-4 py-2 bg-[#1a2340] text-white rounded-lg text-[13px] font-semibold hover:bg-[#232e52] transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
