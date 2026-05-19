import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Auth } from "../context/AuthContext";

const RegisterPage = () => {
  let navigate = useNavigate();

  let { registeredUsers, setRegisteredUsers } = useContext(Auth);

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });

  let handleRegisterSubmit = (data) => {
    let users = [...registeredUsers, data];
    setRegisteredUsers(users);
    localStorage.setItem("registered users", JSON.stringify(users));
    navigate("/");
    reset();
  };

  return (
    <div className="h-full flex flex-col items-center justify-center px-4">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-11 h-11 rounded-xl bg-[#c8f135] flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="#111111"
            className="w-6 h-6"
          >
            <path d="M13 2L4.5 13.5H11L10 22L20.5 9.5H14L13 2Z" />
          </svg>
        </div>
        <span className="text-white text-2xl font-bold tracking-tight">
          Sky<span className="text-[#c8f135]">Mart</span>
        </span>
      </div>

      {/* Card */}
      <form
        onSubmit={handleSubmit(handleRegisterSubmit)}
        className="bg-[#1c1c1c] border border-gray-700/50 rounded-3xl p-10 w-full max-w-lg"
      >
        <h2 className="text-white text-3xl font-bold mb-1">Create account</h2>
        <p className="text-gray-500 text-sm mb-8">
          Join SkyMart and start shopping
        </p>

        {/* Full Name */}
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 text-gray-500"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>
          </div>
          <input
            {...register("fullName", { required: "Fullname is required" })}
            type="text"
            placeholder="Full name"
            className="w-full bg-[#252525] border border-gray-700/60 text-gray-300 placeholder-gray-500 rounded-2xl py-4 pl-12 pr-4 text-sm outline-none focus:border-[#c8f135] transition-colors"
          />
        </div>
        {errors.fullName && (
          <p className="text-red-500 text-sm -mt-1 mb-3">
            {errors.fullName.message}
          </p>
        )}

        {/* Email */}
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 text-gray-500"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
              />
            </svg>
          </div>
          <input
            {...register("email", { required: "Email is required" })}
            type="email"
            placeholder="Email address"
            className="w-full bg-[#252525] border border-gray-700/60 text-gray-300 placeholder-gray-500 rounded-2xl py-4 pl-12 pr-4 text-sm outline-none focus:border-[#c8f135] transition-colors"
          />
        </div>
        {errors.email && (
          <p className="text-red-500 text-sm -mt-1 mb-3">
            {errors.email.message}
          </p>
        )}

        {/* Password */}
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 text-gray-500"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
              />
            </svg>
          </div>
          <input
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be of 6 characters",
              },
            })}
            type="password"
            placeholder="Password (min 6 chars)"
            className="w-full bg-[#252525] border border-gray-700/60 text-gray-300 placeholder-gray-500 rounded-2xl py-4 pl-12 pr-12 text-sm outline-none focus:border-[#c8f135] transition-colors"
          />
          <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 text-gray-500"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
        </div>
        {errors.password && (
          <p className="text-red-500 text-sm -mt-1 mb-3">
            {errors.password.message}
          </p>
        )}

        {/* Create Account Button */}
        <button
          className={`w-full ${isValid ? "bg-[#c8f135] text-black hover:bg-[#d4f54d]" : "bg-gray-500"}  font-bold text-base rounded-2xl py-4 flex items-center justify-center gap-2  transition-colors mb-6`}
        >
          Create Account
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-4 h-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </button>

        {/* Sign In Link */}
        <p className="text-center text-gray-500 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/")}
            className="text-[#c8f135] font-bold hover:underline cursor-pointer"
          >
            Sign in
          </span>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;
