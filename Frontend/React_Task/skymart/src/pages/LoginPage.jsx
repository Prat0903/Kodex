import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { Auth } from "../context/AuthContext";
import { useNavigate } from "react-router";

const LoginPage = () => {
  let { registeredUsers, setLoggedinUser } = useContext(Auth);
  let navigate = useNavigate();

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });

  let handleLoginSubmit = (data) => {
    let loggedIn = registeredUsers.find(
      (user) => user.email === data.email && user.password === data.password,
    );

    if (loggedIn) {
      setLoggedinUser(loggedIn);
      localStorage.setItem("logged user", JSON.stringify(loggedIn));
      alert("User logged in!!");
    } else {
      alert("Invalid Credentials!!");
    }
    reset();
  };

  return (
    <div className="h-full flex flex-col">
      {/* Navbar */}
      <nav className="px-10 py-6">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-[#c8f135] flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="#111111"
              className="w-5 h-5"
            >
              <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
            </svg>
          </div>
          <span className="text-white text-xl font-bold tracking-tight">
            Sky<span className="text-[#c8f135]">Mart</span>
          </span>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-1 items-stretch">
        {/* Left Panel */}
        <div className="w-1/2  flex flex-col justify-center px-16 py-12 border-r">
          <p className="text-[#c8f135] text-sm font-semibold tracking-widest uppercase mb-6">
            Welcome Back
          </p>
          <h1 className="text-white text-5xl font-extrabold leading-tight mb-2">
            Shop the future.
          </h1>
          <h1 className="text-[#c8f135] text-5xl font-extrabold leading-tight mb-8">
            Today.
          </h1>
          <p className="text-gray-400 text-base leading-relaxed max-w-sm mb-16">
            Thousands of products, lightning-fast delivery, and prices that make
            your wallet happy.
          </p>

          {/* Stats */}
          <div className="flex gap-4">
            {[
              { value: "20K+", label: "Products" },
              { value: "50K+", label: "Users" },
              { value: "4.9★", label: "Rating" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="w-52 h-24 border border-gray-700 rounded-xl px-8 py-5 flex flex-col items-center gap-1 bg-[#1a1a1a]"
              >
                <span className="text-white text-xl font-bold">
                  {stat.value}
                </span>
                <span className="text-gray-400 text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-1/2 flex items-center justify-center px-16 py-12">
          <form
            onSubmit={handleSubmit(handleLoginSubmit)}
            className="bg-[#1c1c1c] rounded-2xl p-10 w-full max-w-md border border-gray-500"
          >
            <h2 className="text-white text-2xl font-bold mb-1">Sign in</h2>
            <p className="text-gray-400 text-sm mb-8">
              Enter your credentials to continue
            </p>

            {/* Email Field */}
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
                className="w-full bg-[#252525] border border-gray-700 text-gray-300 placeholder-gray-500 rounded-xl py-3.5 pl-12 pr-4 text-sm outline-none focus:border-[#c8f135] transition-colors"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 -mt-1 mb-3 text-sm">
                {errors.email.message}
              </p>
            )}

            {/* Password Field */}
            <div className="relative mb-6">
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
                    message: "Password must be of 6 charcters",
                  },
                })}
                type="password"
                placeholder="Password"
                className="w-full bg-[#252525] border border-gray-700 text-gray-300 placeholder-gray-500 rounded-xl py-3.5 pl-12 pr-12 text-sm outline-none focus:border-[#c8f135] transition-colors"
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
              <p className="text-red-500 text-sm -mt-3 mb-3">
                {errors.password.message}
              </p>
            )}

            {/* Sign In Button */}
            <button
              className={`w-full ${isValid ? "bg-[#c8f135] text-[#111111] hover:bg-[#d4f54d]" : "bg-gray-400"}  font-bold text-base rounded-xl py-3.5 flex items-center justify-center gap-2  transition-colors`}
            >
              Sign in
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

            {/* Create Account */}
            <p className="text-center text-gray-400 text-sm mt-6">
              Don't have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-[#c8f135] font-semibold hover:underline cursor-pointer"
              >
                Create one
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
