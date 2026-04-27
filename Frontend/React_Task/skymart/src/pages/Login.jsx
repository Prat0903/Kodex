import React from "react";

const Login = () => {
  return (
    <div className="min-h-screen bg-[#111111] flex">
      {/* Left Panel */}
      <div className="w-1/2 flex flex-col justify-between p-12 border-r">
        {/* Logo */}
        <div>
          <span className="text-white text-xl font-bold tracking-tight">
            Sky<span className="text-[#c6f135]">Mart</span>
          </span>
        </div>

        {/* Hero Text */}
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-[#c6f135] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              Welcome Back
            </p>
            <h1 className="text-white text-5xl font-bold leading-tight">
              Shop the future.
              <br />
              <span className="text-[#c6f135]">Today.</span>
            </h1>
          </div>
          <p className="text-gray-400 text-base leading-relaxed max-w-xs">
            Thousands of products, lightning-fast delivery, and prices that make
            your wallet happy.
          </p>

          {/* Stats */}
          <div className="flex gap-4 mt-4">
            <div className="flex-1 border border-gray-700 rounded-xl px-4 py-4 flex flex-col items-center justify-center gap-1">
              <span className="text-white text-xl font-bold">20K+</span>
              <span className="text-gray-400 text-sm">Products</span>
            </div>
            <div className="flex-1 border border-gray-700 rounded-xl px-4 py-4 flex flex-col items-center justify-center gap-1">
              <span className="text-white text-xl font-bold">50K+</span>
              <span className="text-gray-400 text-sm">Users</span>
            </div>
            <div className="flex-1 border border-gray-700 rounded-xl px-4 py-4 flex flex-col items-center justify-center gap-1">
              <span className="text-white text-xl font-bold">4.9★</span>
              <span className="text-gray-400 text-sm">Rating</span>
            </div>
          </div>
        </div>

        <div />
      </div>

      {/* Right Panel */}
      <div className="w-1/2 flex items-center justify-center p-12">
        <div className="w-full max-w-md bg-[#1a1a1a] border border-gray-800 rounded-2xl p-10 flex flex-col gap-6">
          <div>
            <h2 className="text-white text-2xl font-bold mb-1">Sign in</h2>
            <p className="text-gray-400 text-sm">
              Enter your credentials to continue
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email address"
              className="bg-[#111111] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none w-full"
            />
            <input
              type="password"
              placeholder="Password"
              className="bg-[#111111] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none w-full"
            />
          </div>

          <button className="w-full bg-[#c6f135] text-black font-semibold text-base rounded-xl py-3.5">
            Sign in →
          </button>

          <p className="text-center text-gray-400 text-md">
            Don't have an account?{" "}
            <span className="text-[#c6f135] font-semibold text-lg">
              Create one
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
