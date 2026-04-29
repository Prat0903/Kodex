import React from "react";
import Input from "../../../shared/components/Input";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

const LoginPage = () => {
  let navigate = useNavigate();
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });

  let handleFormSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#e8edf5] via-[#dce4f0] to-[#c8d5e8] flex flex-col items-center justify-center gap-5 px-4 py-10 font-sans">
      {/* Brand */}
      <div className="flex flex-col items-center gap-2 mb-1">
        <div className="w-13 h-13 bg-[#1a2340] rounded-[14px] flex items-center justify-center">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3C7.5 3 4 6.5 4 11C4 13.8 5.4 16.3 7.5 17.8L7 21L10.5 19.3C11 19.4 11.5 19.5 12 19.5C16.5 19.5 20 16 20 11.5C20 7 16.5 3 12 3Z"
              fill="white"
              opacity="0.9"
            />
            <circle cx="12" cy="10" r="3" fill="#1a2340" />
            <path
              d="M8 15.5C8 13.3 9.8 11.5 12 11.5C14.2 11.5 16 13.3 16 15.5"
              stroke="#1a2340"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <h1 className="text-[22px] font-bold text-[#1a2340] tracking-tight">
          Nexus ERP
        </h1>
        <p className="text-[12.5px] text-[#7a8aaa]">
          Enterprise Resource Planning Core
        </p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-[20px] px-9 pt-9 pb-7 w-full max-w-105 shadow-[0_4px_32px_rgba(30,50,100,0.10),0_1px_4px_rgba(30,50,100,0.06)]">
        <h2 className="text-[22px] font-bold text-[#1a2340] mb-1">
          Employee Login
        </h2>
        <p className="text-[13.5px] text-[#8a9ab8] mb-6">
          Access your secure workspace
        </p>

        {/* Fields */}
        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className="flex flex-col gap-4 mb-4"
        >
          {/* Employee ID */}
          <Input
            register={register}
            name={"email"}
            rules={{
              required: "Email is required",
            }}
            error={errors.email}
            placeholder={"Enter your email"}
            type={"email"}
            label={"Enter your email address"}
          />

          {/* Password */}
          <div>
            <Input
              register={register}
              name={"password"}
              rules={{
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be atleast 6 characters long",
                },
              }}
              error={errors.password}
              placeholder={"Enter your password"}
              type={"password"}
              label={"Enter your password"}
            />
          </div>
          <div className="text-black text-center">
            <p>
              Don't have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-blue-600 font-semibold cursor-pointer"
              >
                Create one
              </span>
            </p>
          </div>
          <button
            disabled={!isValid}
            className={`w-full py-3.25 ${isValid ? "bg-[#1a2340]" : "bg-gray-500"} text-white rounded-xl text-[15px] font-semibold flex items-center justify-center gap-2.5 tracking-wide ${isValid ? "hover:bg-[#232e52]" : "hover:bg-gray-600"} active:scale-[0.99] transition-all mb-5`}
          >
            Login
            <svg
              className="w-4.75 h-4.75"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
              <polyline points="10 17 15 12 10 7" />
              <line x1="15" y1="12" x2="3" y2="12" />
            </svg>
          </button>
        </form>

        {/* Login Button */}
      </div>
    </div>
  );
};

export default LoginPage;
