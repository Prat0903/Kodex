import React from "react";
import Input from "../../../shared/components/Input";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";

const RegisterPage = () => {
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
          Create Account
        </h2>
        <p className="text-[13.5px] text-[#8a9ab8] mb-6">
          Register to access your workspace
        </p>

        {/* Fields */}
        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className="flex flex-col gap-4 mb-4"
        >
          {/* Full Name */}
          <Input
            register={register}
            name={"fullName"}
            rules={{
              required: "Full name is required",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters long",
              },
            }}
            error={errors.fullName}
            placeholder={"Enter your full name"}
            type={"text"}
            label={"Full Name"}
          />

          {/* Email */}
          <Input
            register={register}
            name={"email"}
            rules={{
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            }}
            error={errors.email}
            placeholder={"Enter your email address"}
            type={"email"}
            label={"Email Address"}
          />

          {/* Password */}
          <Input
            register={register}
            name={"password"}
            rules={{
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters long",
              },
            }}
            error={errors.password}
            placeholder={"Create a password"}
            type={"password"}
            label={"Password"}
          />

          {/* Already have an account */}
          <div className="text-black text-center">
            <p>
              Already have an account?{" "}
              <span
                onClick={() => navigate("/")}
                className="text-blue-600 font-semibold cursor-pointer"
              >
                Sign in
              </span>
            </p>
          </div>

          {/* Submit Button */}
          <button
            disabled={!isValid}
            className={`w-full py-3.25 ${
              isValid ? "bg-[#1a2340]" : "bg-gray-500"
            } text-white rounded-xl text-[15px] font-semibold flex items-center justify-center gap-2.5 tracking-wide ${
              isValid ? "hover:bg-[#232e52]" : "hover:bg-gray-600"
            } active:scale-[0.99] transition-all mb-5`}
          >
            Create Account
            <svg
              className="w-4.75 h-4.75"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
