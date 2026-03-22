import React, { useRef } from "react";

const App = () => {
  console.log("app rendering");

  // let inpRefName = useRef();
  // let inpRefEmail = useRef();
  // let inpRefPass = useRef();
  // let inpRefMobile = useRef();

  let inpRef = useRef({});

  return (
    <div className="h-screen bg-[#222] font-[nunito] text-white flex flex-col items-center justify-center gap-5">
      <h1 className="text-4xl font-bold">Create Account</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          console.log(inpRef.current.name.value);
          console.log(inpRef.current.email.value);
          console.log(inpRef.current.pass.value);
          console.log(inpRef.current.mobile.value);
        }}
        className="border border-gray-300 rounded-xl w-[28%] p-5 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-2">
          <label className="text-md font-semibold" htmlFor="">
            Name
          </label>
          <input
            ref={(e) => {
              inpRef.current.name = e;
            }}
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
            ref={(e) => {
              inpRef.current.email = e;
            }}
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
            ref={(e) => {
              inpRef.current.pass = e;
            }}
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
            ref={(e) => {
              inpRef.current.mobile = e;
            }}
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
