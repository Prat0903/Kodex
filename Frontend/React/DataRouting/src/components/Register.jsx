import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Register = () => {
  let { setRegisteredUsers, registeredUsers } = useContext(AuthContext);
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
    let users = [...registeredUsers, data];
    setRegisteredUsers(users);
    localStorage.setItem("registered users", JSON.stringify(users));
    toast.success("User registered!!");
    navigate("/");
    reset();
  };

  return (
    <div className="h-full flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="w-full max-w-md bg-[#1a1a1a] rounded-2xl border border-[#2e2e2e] shadow-2xl overflow-hidden"
      >
        {/* Top accent bar */}
        <div className="h-1 w-full bg-linear-to-r from-[#e8c97a] via-[#f0e0a0] to-[#c9a84c]" />

        <div className="px-8 pt-8 pb-10">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-serif text-white mb-1">
              Hello there!!
            </h1>
            <p className="text-[#888] text-sm">Create your account</p>
          </div>

          {/* Fields */}
          <div className="space-y-5">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-[#888]">Full Name</label>
              <input
                {...register("name", { required: "name is required" })}
                type="text"
                placeholder="John Doe"
                className="w-full bg-[#111] border border-[#2e2e2e] text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-[#e8c97a] transition-colors placeholder:text-[#444]"
              />
              {errors.name && (
                <p className="text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-[#888]">Email Address</label>
              <input
                {...register("email", { required: "email is required" })}
                type="email"
                placeholder="john@example.com"
                className="w-full bg-[#111] border border-[#2e2e2e] text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-[#e8c97a] transition-colors placeholder:text-[#444]"
              />
              {errors.email && (
                <p className="text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-[#888]">Password</label>
              <input
                {...register("password", {
                  required: "password is required",
                  minLength: {
                    value: 6,
                    message: "password must be of 6 characters",
                  },
                })}
                type="password"
                placeholder="••••••••"
                className="w-full bg-[#111] border border-[#2e2e2e] text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-[#e8c97a] transition-colors placeholder:text-[#444]"
              />
              {errors.password && (
                <p className="text-red-500">{errors.password.message}</p>
              )}
            </div>

            <button
              disabled={!isValid}
              className={`w-full ${!isValid ? "bg-gray-500" : "bg-linear-to-r from-[#c9a84c] to-[#e8c97a] hover:opacity-90 transition-all duration-300"} text-[#0f0f0f] font-semibold text-sm py-3.5 rounded-xl cursor-pointer`}
            >
              Sign Up
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-[#2e2e2e]" />
            <span className="text-xs text-[#555]">or</span>
            <div className="flex-1 h-px bg-[#2e2e2e]" />
          </div>

          {/* Register */}
          <p className="text-center text-sm text-[#666]">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/")}
              className="text-blue-600 cursor-pointer"
            >
              Login here
            </span>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;
