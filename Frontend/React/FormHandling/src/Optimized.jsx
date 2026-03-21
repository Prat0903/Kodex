import React, { useState } from "react";

const Optimized = () => {
  let [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
  });

  let [arr, setArr] = useState([]);
  console.log("arr", arr);

  let handleChange = (e) => {
    let { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
    // setFormValues({ ...formValues, [e.target.name]: e.target.value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    console.log("formValues:", formValues);
    setArr([...arr, formValues]);
    setFormValues({
      name: "",
      email: "",
      password: "",
      mobile: "",
    });
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-5">
      <h1 className="text-4xl font-bold">Create Account</h1>
      <form
        onSubmit={handleSubmit}
        className="border border-gray-300 rounded-xl w-[28%] p-5 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-2">
          <label className="text-md font-semibold" htmlFor="">
            Name
          </label>
          <input
            value={formValues.name}
            name="name"
            onChange={handleChange}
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
            value={formValues.email}
            name="email"
            onChange={handleChange}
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
            value={formValues.password}
            name="password"
            onChange={handleChange}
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
            value={formValues.mobile}
            name="mobile"
            onChange={handleChange}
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

export default Optimized;
