import React from "react";

const hiringData = [
  { month: "JAN", h2023: 52, h2022: 38 },
  { month: "FEB", h2023: 68, h2022: 45 },
  { month: "MAR", h2023: 60, h2022: 50 },
  { month: "APR", h2023: 80, h2022: 55 },
  { month: "MAY", h2023: 48, h2022: 62 },
  { month: "JUN", h2023: 95, h2022: 70 },
  { month: "JUL", h2023: 72, h2022: 58 },
];

const deptData = [
  { name: "Engineering", pct: 42, color: "bg-blue-600" },
  { name: "Sales & Marketing", pct: 28, color: "bg-purple-500" },
  { name: "Operations", pct: 15, color: "bg-green-500" },
  { name: "HR & Admin", pct: 15, color: "bg-fuchsia-500" },
];

const recentActivity = [
  {
    icon: (
      <svg
        className="w-4 h-4 text-blue-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    bg: "bg-blue-50",
    title: "Payroll processed for Oct 2023",
    meta: "2 hours ago • By System",
  },
  {
    icon: (
      <svg
        className="w-4 h-4 text-green-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <line x1="19" y1="8" x2="19" y2="14" />
        <line x1="22" y1="11" x2="16" y2="11" />
      </svg>
    ),
    bg: "bg-green-50",
    title: "New hire: Sarah Jenkins (Design)",
    meta: "5 hours ago • By HR Admin",
  },
  {
    icon: (
      <svg
        className="w-4 h-4 text-yellow-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    bg: "bg-yellow-50",
    title: "Low stock alert: Server Hardware",
    meta: "8 hours ago • By Inventory",
  },
  {
    icon: (
      <svg
        className="w-4 h-4 text-gray-500"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
    bg: "bg-gray-100",
    title: "Compliance policy updated",
    meta: "Yesterday • By Admin Console",
  },
  {
    icon: (
      <svg
        className="w-4 h-4 text-blue-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    bg: "bg-blue-50",
    title: "Quarterly server maintenance completed",
    meta: "Oct 22 • By IT Operations",
  },
];

const maxBar = Math.max(...hiringData.map((d) => Math.max(d.h2023, d.h2022)));

const HomePage = () => {
  return (
    <div className="flex-1 bg-[#f4f6fb] min-h-screen flex flex-col">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-3 flex items-center justify-between sticky top-0 z-20">
        <h1 className="text-[18px] font-extrabold text-[#1a2340] tracking-tight">
          Enterprise ERP
        </h1>
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3.5 py-2 w-70">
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
            placeholder="Search resources..."
            className="bg-transparent text-[13px] text-gray-500 outline-none w-full placeholder:text-gray-400"
          />
        </div>
        <div className="flex items-center gap-4">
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
          </div>
          <div className="flex items-center gap-2.5 pl-3 border-l border-gray-200">
            <div className="text-right">
              <p className="text-[13px] font-bold text-[#1a2340] leading-tight">
                Alex Rivers
              </p>
              <p className="text-[10.5px] text-gray-400 tracking-wide uppercase leading-tight">
                Administrator
              </p>
            </div>
            <div className="w-9 h-9 rounded-full overflow-hidden">
              <img
                src="https://i.pravatar.cc/36?img=68"
                alt="Alex Rivers"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-7 py-6 overflow-auto">
        {/* Page Title Row */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-[22px] font-extrabold text-[#1a2340] tracking-tight mb-0.5">
              Operations Dashboard
            </h2>
            <p className="text-[13.5px] text-gray-500">
              Real-time overview of your enterprise resources and performance.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg text-[13px] font-medium text-[#1a2340] bg-white hover:bg-gray-50 transition-colors">
              <svg
                className="w-4 h-4 text-gray-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Oct 24, 2023 – Today
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg text-[13px] font-semibold hover:bg-blue-700 transition-colors">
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
              Export Data
            </button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 px-5 py-4 flex items-start justify-between">
            <div>
              <p className="text-[10.5px] font-semibold text-gray-400 tracking-widest uppercase mb-2">
                Total Employees
              </p>
              <p className="text-[28px] font-extrabold text-[#1a2340] leading-none mb-1">
                1,284
              </p>
              <p className="text-[12.5px] font-semibold text-green-500">
                +4.2%
              </p>
            </div>
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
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

          <div className="bg-white rounded-xl border border-gray-200 px-5 py-4 flex items-start justify-between">
            <div>
              <p className="text-[10.5px] font-semibold text-gray-400 tracking-widest uppercase mb-2">
                New Hires
              </p>
              <div className="flex items-baseline gap-2 mb-1">
                <p className="text-[28px] font-extrabold text-[#1a2340] leading-none">
                  42
                </p>
                <p className="text-[12.5px] text-gray-400">This month</p>
              </div>
            </div>
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5 text-green-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <line x1="19" y1="8" x2="19" y2="14" />
                <line x1="22" y1="11" x2="16" y2="11" />
              </svg>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 px-5 py-4 flex items-start justify-between">
            <div>
              <p className="text-[10.5px] font-semibold text-gray-400 tracking-widest uppercase mb-2">
                Attendance Rate
              </p>
              <div className="flex items-baseline gap-2 mb-1">
                <p className="text-[28px] font-extrabold text-[#1a2340] leading-none">
                  96.8%
                </p>
                <p className="text-[12.5px] font-semibold text-red-400">
                  -0.5%
                </p>
              </div>
            </div>
            <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5 text-purple-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 px-5 py-4 flex items-start justify-between">
            <div>
              <p className="text-[10.5px] font-semibold text-gray-400 tracking-widest uppercase mb-2">
                Pending Tasks
              </p>
              <div className="flex items-baseline gap-2 mb-1">
                <p className="text-[28px] font-extrabold text-[#1a2340] leading-none">
                  18
                </p>
                <span className="text-[10.5px] font-bold text-orange-500 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-md">
                  CRITICAL
                </span>
              </div>
            </div>
            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center shrink-0">
              <svg
                className="w-5 h-5 text-orange-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom 2-col layout */}
        <div className="grid grid-cols-[1fr_300px] gap-5">
          {/* Left */}
          <div className="flex flex-col gap-5">
            {/* Hiring Trends */}
            <div className="bg-white rounded-xl border border-gray-200 px-6 py-5">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-[15px] font-bold text-[#1a2340]">
                  Hiring Trends
                </h3>
                <div className="flex items-center gap-4 text-[12px]">
                  <span className="flex items-center gap-1.5 text-gray-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />{" "}
                    2023
                  </span>
                  <span className="flex items-center gap-1.5 text-gray-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-gray-300 inline-block" />{" "}
                    2022
                  </span>
                </div>
              </div>
              <div
                className="flex items-end justify-between gap-2 px-1"
                style={{ height: "200px" }}
              >
                {hiringData.map(({ month, h2023, h2022 }) => (
                  <div
                    key={month}
                    className="flex flex-col items-center gap-2 flex-1"
                  >
                    <div
                      className="flex items-end gap-1 w-full justify-center"
                      style={{ height: "170px" }}
                    >
                      <div
                        className="bg-gray-200 rounded-t-sm w-3.25"
                        style={{ height: `${(h2022 / maxBar) * 100}%` }}
                      />
                      <div
                        className="bg-blue-600 rounded-t-sm w-3.25"
                        style={{ height: `${(h2023 / maxBar) * 100}%` }}
                      />
                    </div>
                    <p className="text-[10.5px] text-gray-400 font-medium">
                      {month}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dept + System Health */}
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-gray-200 px-5 py-5">
                <h3 className="text-[15px] font-bold text-[#1a2340] mb-4">
                  Dept Distribution
                </h3>
                <div className="flex flex-col gap-4">
                  {deptData.map(({ name, pct, color }) => (
                    <div key={name}>
                      <div className="flex justify-between mb-1.5">
                        <p className="text-[12.5px] text-gray-600">{name}</p>
                        <p className="text-[12.5px] font-semibold text-[#1a2340]">
                          {pct}%
                        </p>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5">
                        <div
                          className={`${color} h-1.5 rounded-full`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#1a2340] rounded-xl px-5 py-5">
                <h3 className="text-[15px] font-bold text-white mb-3">
                  System Health
                </h3>
                <div className="flex items-center gap-2 mb-5">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                  <p className="text-[12px] text-green-400 font-medium">
                    All modules operational
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="bg-white/10 rounded-lg px-4 py-3 flex items-center justify-between">
                    <p className="text-[12.5px] text-gray-300">
                      Database Uptime
                    </p>
                    <p className="text-[16px] font-extrabold text-white">
                      99.9%
                    </p>
                  </div>
                  <div className="bg-white/10 rounded-lg px-4 py-3 flex items-center justify-between">
                    <p className="text-[12.5px] text-gray-300">API Response</p>
                    <p className="text-[16px] font-extrabold text-white">
                      120ms
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-5">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-gray-200 px-5 py-5">
              <h3 className="text-[15px] font-bold text-[#1a2340] mb-4">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {["ADD STAFF", "RUN PAYROLL", "GEN REPORT", "NEW ORDER"].map(
                  (label) => (
                    <button
                      key={label}
                      className="flex flex-col items-center justify-center gap-2.5 py-5 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-colors"
                    >
                      <svg
                        className="w-5 h-5 text-blue-600"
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
                      <p className="text-[10px] font-bold text-gray-500 tracking-widest">
                        {label}
                      </p>
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-gray-200 px-5 py-5 flex-1">
              <h3 className="text-[15px] font-bold text-[#1a2340] mb-4">
                Recent Activity
              </h3>
              <div className="flex flex-col gap-4">
                {recentActivity.map(({ icon, bg, title, meta }, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className={`w-8 h-8 ${bg} rounded-full flex items-center justify-center shrink-0 mt-0.5`}
                    >
                      {icon}
                    </div>
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#1a2340] leading-snug">
                        {title}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{meta}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-5 text-[11.5px] font-bold text-blue-600 hover:underline tracking-widest uppercase">
                View All Activity
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
