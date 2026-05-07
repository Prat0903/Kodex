import React from "react";
import { useForm } from "react-hook-form";

const Register = ({ setToggle }) => {
  const {
    register,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  return (
    <div className="min-h-screen flex items-center justify-center px-4 text-black">
      <div className="bg-white border border-gray-200 rounded-xl p-8 w-full max-w-sm">
        <h1 className="text-xl font-medium text-gray-900 mb-1">
          Create account
        </h1>
        <p className="text-sm text-gray-500 mb-7">
          Fill in the details to get started
        </p>

        <form>
          {/* Username */}
          <div className="mb-4">
            <label className="block text-sm text-gray-500 mb-1.5">
              Username
            </label>
            <input
              type="text"
              placeholder="johndoe"
              className={`w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-300 transition ${
                errors.username ? "border-red-400" : "border-gray-200"
              }`}
              {...register("username", {
                required: "Username is required",
              })}
            />
            {errors.username && (
              <p className="text-xs text-red-500 mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm text-gray-500 mb-1.5">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className={`w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-300 transition ${
                errors.email ? "border-red-400" : "border-gray-200"
              }`}
              {...register("email", {
                required: "Email is required",
              })}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-sm text-gray-500 mb-1.5">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className={`w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-300 transition ${
                errors.password ? "border-red-400" : "border-gray-200"
              }`}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button className="w-full bg-gray-900 text-white text-sm font-medium py-2 rounded-lg hover:bg-gray-700 transition ">
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-5">
          Already have an account?{" "}
          <span
            onClick={() => setToggle((prev) => !prev)}
            className="text-blue-500 font-semibold cursor-pointer"
          >
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
