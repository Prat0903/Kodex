import React from "react";
import { useForm } from "react-hook-form";

const App = () => {
  console.log("app rendering");

  let { register, handleSubmit, reset } = useForm();

  return (
    <div className="h-screen bg-[#222] font-[nunito] text-white flex flex-col items-center justify-center gap-5">
      <h1 className="text-4xl font-bold">Create Account</h1>
      <form
        onSubmit={handleSubmit((data) => {
          console.log(data);
          reset();
        })}
        className="border border-gray-300 rounded-xl w-[28%] p-5 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-2">
          <label className="text-md font-semibold" htmlFor="">
            Name
          </label>
          <input
            {...register("name")}
            name="name"
            className="border border-gray-300 p-2 rounded-lg outline-none"
            type="text"
            placeholder="John Doe"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-md font-semibold" htmlFor="">
            Email
          </label>
          <input
            {...register("email")}
            name="email"
            className="border border-gray-300 p-2 rounded-lg outline-none"
            type="text"
            placeholder="example@xyz"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-md font-semibold" htmlFor="">
            Password
          </label>
          <input
            {...register("password")}
            name="password"
            className="border border-gray-300 p-2 rounded-lg outline-none"
            type="text"
            placeholder="12345678"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-md font-semibold" htmlFor="">
            Mobile
          </label>
          <input
            {...register("mobile")}
            name="mobile"
            className="border border-gray-300 p-2 rounded-lg outline-none"
            type="number"
            placeholder="0067368341"
          />
        </div>
        <button className="py-2 bg-blue-500 rounded-lg cursor-pointer">
          Submit
        </button>
      </form>
    </div>
  );
};

export default App;
