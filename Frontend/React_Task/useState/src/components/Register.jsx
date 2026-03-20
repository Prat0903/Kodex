import React from "react";

const Register = ({ setToggle }) => {
  return (
    <div>
      <div className="w-[30%] h-[80vh] bg-gray-100 shadow-xl absolute left-[35%] top-[10%] rounded-2xl">
        <h1 className="text-center mt-8 text-3xl font-bold">Create Account</h1>
        <h4 className="text-center mt-2 text-sm opacity-65">Join us today</h4>
        <div className="h-[65%] w-full mt-5 px-12 py-4">
          <h3 className="text-sm font-semibold opacity-75">Full Name</h3>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full h-12 mt-2 mb-5 px-4 outline-gray-500 border border-gray-400 rounded-2xl"
          />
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
            Sign up
          </button>
          <p className="text-sm text-center opacity-65 text-gray-900">
            Already have an account?{" "}
            <a
              onClick={() => setToggle((prev) => !prev)}
              className="font-semibold opacity-100 cursor-default"
            >
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
