import React from "react";

const Login = ({ setToggle }) => {
  return (
    <div>
      <div className="w-[30%] h-[65vh] bg-gray-100 shadow-xl absolute left-[35%] top-[15%] rounded-2xl">
        <h1 className="text-center mt-8 text-3xl font-bold">Welcome Back</h1>
        <h4 className="text-center mt-2 text-sm opacity-65">
          Sign in to your account
        </h4>
        <div className="h-[65%] w-full mt-5 px-12 py-4">
          <h3 className="text-sm font-semibold opacity-75">Email</h3>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full h-12 mt-2 mb-5 px-4 outline-gray-500 border border-gray-400 rounded-2xl"
          />
          <h3 className="text-sm font-semibold opacity-75">Password</h3>
          <input
            type="password"
            value="········"
            className="w-full h-12 mt-2 mb-5 px-4 outline-gray-500 border border-gray-400 rounded-2xl text-gray-500"
          />
          <button className="px-2 py-3 bg-black text-white w-full rounded-xl m-auto text-sm font-semibold hover:bg-gray-800 mb-7">
            Sign in
          </button>
          <p className="text-sm text-center opacity-65 text-gray-900">
            Don't have an account?{" "}
            <a
              onClick={() => setToggle((prev) => !prev)}
              className="font-semibold opacity-100 cursor-default"
            >
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
