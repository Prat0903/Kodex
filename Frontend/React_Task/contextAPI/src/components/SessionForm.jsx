import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { SessionContext } from "../context/SessionContext";

const SessionForm = ({ setToggle }) => {
  let sessionData = useContext(SessionContext);

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });

  let handleFormSubmit = (data) => {
    sessionData.setSessions([
      ...sessionData.sessions,
      { ...data, id: nanoid() },
    ]);
    setToggle((prev) => !prev);
    reset();
  };

  return (
    <div className="h-screen p-5 flex flex-col items-center justify-center gap-8 relative">
      <h1 className="text-5xl">Session Form</h1>
      <button
        onClick={() => setToggle((prev) => !prev)}
        className="px-5 py-1 bg-blue-500 rounded-lg text-lg cursor-pointer absolute top-6 right-20"
      >
        View List
      </button>

      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="w-90 flex flex-col gap-5 border border-gray-200 rounded-lg p-5 shadow-lg shadow-purple-300/30"
        action=""
      >
        <input
          {...register("topic", { required: "Topic name is required" })}
          className="border border-gray-400 p-2 rounded-lg outline-none text-lg"
          type="text"
          placeholder="Topic Name"
        />
        {errors.topic && (
          <p className="text-red-400 text-lg -mt-2 -mb-2">
            {errors.topic.message}
          </p>
        )}
        <select
          {...register("subject", { required: "Please select a subject" })}
          className="border border-gray-400 p-3 rounded-lg outline-none"
          name="subject"
        >
          <option value="">Select a Subject</option>
          <option className="text-black" value="DSA">
            DSA
          </option>
          <option className="text-black" value="Web Dev">
            Web Dev
          </option>
          <option className="text-black" value="DBMS">
            DBMS
          </option>
          <option className="text-black" value="OS">
            OS
          </option>
          <option className="text-black" value="Networking">
            Networking
          </option>
        </select>
        {errors.subject && (
          <p className="text-red-400 text-lg -mt-2 -mb-2">
            {errors.subject.message}
          </p>
        )}
        <input
          {...register("duration", {
            required: "Duration is required",
            minLength: {
              value: 2,
              message: "Minimum 10 minutes is required",
            },
          })}
          className="border border-gray-400 p-2 rounded-lg outline-none text-lg"
          type="number"
          placeholder="Enter Duration in Minutes"
        />
        {errors.duration && (
          <p className="text-red-400 text-lg -mt-2 -mb-2">
            {errors.duration.message}
          </p>
        )}
        <select
          {...register("priority", { required: "Please select a priority" })}
          className="border border-gray-400 p-3 rounded-lg outline-none"
          name="priority"
        >
          <option value="">Select Priority</option>
          <option className="text-black" value="High">
            High
          </option>
          <option className="text-black" value="Medium">
            Medium
          </option>
          <option className="text-black" value="Low">
            Low
          </option>
        </select>
        {errors.priority && (
          <p className="text-red-400 text-lg -mt-2 -mb-2">
            {errors.priority.message}
          </p>
        )}
        <label className="text-lg -mb-2 -mt-1" htmlFor="">
          Select Date
        </label>
        <input
          {...register("date", { required: "Please select a date" })}
          className="border border-gray-400 p-2 rounded-lg outline-none text-lg"
          type="date"
        />
        {errors.date && (
          <p className="text-red-400 text-lg -mt-2 -mb-2">
            {errors.date.message}
          </p>
        )}
        <button
          disabled={!isValid}
          className={`px-3 py-2 ${!isValid ? "bg-gray-600" : "bg-indigo-600"} rounded-lg text-lg cursor-pointer ${!isValid ? "hover:bg-gray-500" : "hover:bg-indigo-500"}  transition-all duration-200 ease-linear`}
        >
          Add Session
        </button>
      </form>
    </div>
  );
};

export default SessionForm;
