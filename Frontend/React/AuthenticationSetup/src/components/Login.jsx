import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../features/authSlice";

const Login = ({ setToggle }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  let dispatch = useDispatch();

  let handleFormSubmit = async (data) => {
    try {
      let res = await axios.post("https://dummyjson.com/auth/login", data);
      console.log(res);
      dispatch(addUser(res.data));
      localStorage.setItem("accessToken", res.data.accessToken);
      reset();
    } catch (error) {
      console.log("Error in Auth API", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 text-black">
      <div className="bg-white border border-gray-200 rounded-xl p-8 w-full max-w-sm">
        <h1 className="text-xl font-medium text-gray-900 mb-1">Sign in</h1>
        <p className="text-sm text-gray-500 mb-7">
          Enter your credentials to continue
        </p>

        <form onSubmit={handleSubmit(handleFormSubmit)}>
          {/* Username */}
          <div className="mb-4">
            <label className="block text-sm text-gray-500 mb-1.5">
              Username
            </label>
            <input
              type="text"
              placeholder="John Doe"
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

          {/* Password */}
          <div className="mb-2">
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

          <button className="w-full mt-2 bg-gray-900 text-white text-sm font-medium py-2 rounded-lg hover:bg-gray-700 transition">
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-5">
          Don't have an account?{" "}
          <span
            onClick={() => setToggle((prev) => !prev)}
            className="text-blue-500 font-semibold cursor-pointer"
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
