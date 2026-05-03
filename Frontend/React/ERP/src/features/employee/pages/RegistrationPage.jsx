import React from "react";
import { useRHF } from "../../../shared/hooks/useRHF";
import { useEmployeeContext } from "../../../shared/hooks/useContextData";
import { nanoid } from "nanoid";
import { storage } from "../../../utils/localStorage";

const RegistrationPage = () => {
  let { register, handleSubmit, reset } = useRHF();
  let { setRegisteredEmployees, registeredEmployees } = useEmployeeContext();

  let handleFormSubmit = (data) => {
    let employees = [...registeredEmployees, { ...data, id: nanoid() }];
    setRegisteredEmployees(employees);
    storage.set("registered employees", employees);
    console.log(data);
    reset();
  };

  return (
    <div className="flex-1 bg-gray-50 min-h-screen flex flex-col">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-3.5 flex items-center justify-between sticky top-0 z-10">
        <h1 className="text-[20px] font-bold text-[#1a2340] tracking-tight">
          Nexus ERP
        </h1>

        {/* Search */}
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3.5 py-2 w-85">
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
            placeholder="Search modules, employees, or reports..."
            className="bg-transparent text-[13px] text-gray-500 outline-none w-full placeholder:text-gray-400"
          />
        </div>

        {/* Right icons + avatar */}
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
          <div className="w-9 h-9 rounded-full bg-blue-100 overflow-hidden">
            <img
              src="https://i.pravatar.cc/36?img=32"
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Page Body */}
      <div>
        {/* Main Content */}
        <main className="flex-1 px-8 py-7">
          {/* Title Row */}
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-[20px] font-bold text-[#1a2340] mb-0.5">
                  Employee Registration
                </h2>
                <p className="text-[13.5px] text-gray-500">
                  Systematic onboarding for global enterprise resources.
                </p>
              </div>
            </div>

            {/* Form Sections */}
            <div className="flex flex-col gap-5">
              {/* Identity*/}
              <div className="flex items-center gap-2.5 mb-3">
                <svg
                  className="w-5 h-5 text-blue-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                  <line x1="12" y1="12" x2="12" y2="16" />
                  <line x1="10" y1="14" x2="14" y2="14" />
                </svg>
                <h3 className="text-[15px] font-bold text-[#1a2340]">
                  Identity
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-5">
                {/* First Name */}
                <div>
                  <label className="block text-[13px] font-medium text-[#3a4a68] mb-1.5">
                    First Name
                  </label>
                  <input
                    {...register("identity.firstName")}
                    type="text"
                    placeholder="e.g. Jonathan"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-[13.5px] text-[#1a2340] bg-white outline-none focus:border-blue-400 transition-colors placeholder:text-gray-300"
                  />
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-[13px] font-medium text-[#3a4a68] mb-1.5">
                    Last Name
                  </label>
                  <input
                    {...register("identity.lastName")}
                    type="text"
                    placeholder="e.g. Smith"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-[13.5px] text-[#1a2340] bg-white outline-none focus:border-blue-400 transition-colors placeholder:text-gray-300"
                  />
                </div>

                {/* Employee ID */}
                <div>
                  <label className="block text-[13px] font-medium text-[#3a4a68] mb-1.5">
                    Employee ID
                  </label>
                  <div className="flex gap-2">
                    <input
                      {...register("identity.employeeID")}
                      type="text"
                      className="flex-1 px-3.5 py-2.5 border border-gray-200 rounded-lg text-[13.5px] text-[#1a2340] bg-white outline-none focus:border-blue-400 transition-colors"
                    />
                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-[13px] font-medium text-[#3a4a68] mb-1.5">
                    Status
                  </label>
                  <div className="relative">
                    <select
                      {...register("identity.status")}
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-[13.5px] text-[#1a2340] bg-white outline-none appearance-none focus:border-blue-400 transition-colors cursor-pointer"
                    >
                      <option value={"active"}>Active</option>
                      <option value={"inactive"}>Inactive</option>
                      <option value={"on-leave"}>On Leave</option>
                      <option value={"remote"}>Remote</option>
                    </select>
                    <svg
                      className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>

                {/* Department */}
                <div>
                  <label className="block text-[13px] font-medium text-[#3a4a68] mb-1.5">
                    Department
                  </label>
                  <div className="relative">
                    <select
                      {...register("identity.department")}
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-[13.5px] text-[#1a2340] bg-white outline-none appearance-none focus:border-blue-400 transition-colors cursor-pointer"
                    >
                      <option value={"Engineering"}>Engineering</option>
                      <option value={"Human Resources"}>Human Resources</option>
                      <option value={"Finanace"}>Finance</option>
                      <option value={"Creative"}>Creative</option>
                      <option value={"Operations"}>Operations</option>
                    </select>
                    <svg
                      className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>

                {/* Role */}
                <div>
                  <label className="block text-[13px] font-medium text-[#3a4a68] mb-1.5">
                    Role
                  </label>
                  <div className="relative">
                    <select
                      {...register("identity.role")}
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-[13.5px] text-[#1a2340] bg-white outline-none appearance-none focus:border-blue-400 transition-colors cursor-pointer"
                    >
                      <option value={"Senior Analyst"}>Senior Analyst</option>
                      <option value={"Junior Analyst"}>Junior Analyst</option>
                      <option value={"Manager"}>Manager</option>
                      <option value={"Director"}>Director</option>
                      <option value={"Engineer"}>Engineer</option>
                    </select>
                    <svg
                      className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Communication Access */}
              <div className="flex items-center gap-2.5 mb-3 mt-4">
                <svg
                  className="w-5 h-5 text-blue-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <h3 className="text-[15px] font-bold text-[#1a2340]">
                  Communication Access
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-5">
                {/* Professional Email */}
                <div>
                  <label className="block text-[13px] font-medium text-[#3a4a68] mb-1.5">
                    Professional Email
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-[13px]">
                      @
                    </span>
                    <input
                      {...register("communication.email")}
                      type="email"
                      placeholder="j.smith@nexus-erp.com"
                      className="w-full pl-8 pr-3.5 py-2.5 border border-gray-200 rounded-lg text-[13.5px] text-[#1a2340] bg-white outline-none focus:border-blue-400 transition-colors placeholder:text-gray-300"
                    />
                  </div>
                </div>

                {/* Direct Phone */}
                <div>
                  <label className="block text-[13px] font-medium text-[#3a4a68] mb-1.5">
                    Direct Phone
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <input
                      {...register("communication.phone")}
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full pl-8 pr-3.5 py-2.5 border border-gray-200 rounded-lg text-[13.5px] text-[#1a2340] bg-white outline-none focus:border-blue-400 transition-colors placeholder:text-gray-300"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Bar */}
            <div className="mt-6 px-6 py-4">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-[#1a2340] text-white rounded-lg text-[13.5px] font-semibold hover:bg-[#232e52] transition-colors">
                Complete Registration
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default RegistrationPage;
