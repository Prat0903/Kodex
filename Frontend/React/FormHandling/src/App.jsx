// import React from "react";
// import { useState } from "react";

// const App = () => {
//   let [name, setName] = useState("");
//   let [email, setEmail] = useState("");
//   let [password, setPassword] = useState("");
//   let [number, setNumber] = useState("");

//   return (
//     <div className="h-screen flex flex-col items-center justify-center gap-5">
//       <h1 className="text-4xl font-bold">Create Account</h1>
//       <form
//         onSubmit={(e) => {
//           e.preventDefault();
//           console.log("name", name);
//           console.log("email", email);
//           console.log("password", password);
//           console.log("number", number);
//         }}
//         className="border border-gray-300 rounded-xl w-[28%] p-5 flex flex-col gap-5"
//       >
//         <div className="flex flex-col gap-2">
//           <label className="text-md font-semibold" htmlFor="">
//             Name
//           </label>
//           <input
//             onChange={(e) => setName(e.target.value)}
//             className="border border-gray-300 p-2 rounded-lg outline-none"
//             type="text"
//             placeholder="John Doe"
//           />
//         </div>
//         <div className="flex flex-col gap-2">
//           <label className="text-md font-semibold" htmlFor="">
//             Email
//           </label>
//           <input
//             onChange={(e) => setEmail(e.target.value)}
//             className="border border-gray-300 p-2 rounded-lg outline-none"
//             type="text"
//             placeholder="example@xyz"
//           />
//         </div>
//         <div className="flex flex-col gap-2">
//           <label className="text-md font-semibold" htmlFor="">
//             Password
//           </label>
//           <input
//             onChange={(e) => setPassword(e.target.value)}
//             className="border border-gray-300 p-2 rounded-lg outline-none"
//             type="text"
//             placeholder="12345678"
//           />
//         </div>
//         <div className="flex flex-col gap-2">
//           <label className="text-md font-semibold" htmlFor="">
//             Mobile
//           </label>
//           <input
//             onChange={(e) => setNumber(e.target.value)}
//             className="border border-gray-300 p-2 rounded-lg outline-none"
//             type="number"
//             placeholder="0067368341"
//           />
//         </div>
//         <button className="py-2 bg-blue-500 rounded-lg cursor-pointer">
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// };

// export default App;

import React, { useState } from "react";

const App = () => {
  let [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    number: "",
  });

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-5">
      <h1 className="text-4xl font-bold">Create Account</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          console.log("formValues:", formValues);
        }}
        className="border border-gray-300 rounded-xl w-[28%] p-5 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-2">
          <label className="text-md font-semibold" htmlFor="">
            Name
          </label>
          <input
            onChange={(e) =>
              setFormValues({ ...formValues, name: e.target.value })
            }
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
            onChange={(e) =>
              setFormValues({ ...formValues, email: e.target.value })
            }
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
            onChange={(e) =>
              setFormValues({ ...formValues, password: e.target.value })
            }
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
            onChange={(e) =>
              setFormValues({ ...formValues, number: e.target.value })
            }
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
