import React from "react";
import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";

const AddUserForm = ({ setUsers, setToggle, editUser, setEditUser, users }) => {
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: editUser,
  });

  let handleFormSubmit = (data) => {
    if (editUser) {
      setUsers((prev) => {
        let updatedUsers = prev.map((elem) => {
          return elem.id === editUser.id ? { ...elem, ...data } : elem;
        });
        localStorage.setItem("users", JSON.stringify(updatedUsers));
        return updatedUsers;
      });
      setEditUser(null);
    } else {
      let userArr = [...users, { ...data, id: nanoid() }];
      setUsers(userArr);
      localStorage.setItem("users", JSON.stringify(userArr));
    }
    setToggle((prev) => !prev);
    reset();
  };

  return (
    <div className="h-[90%] flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Add a User</h1>

      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="border border-gray-200 p-3 rounded-lg flex flex-col gap-5 w-[25%] shadow-2xl shadow-gray-100/30"
      >
        <input
          {...register("name", { required: "Employee name is required!!" })}
          className="border p-2 rounded-lg outline-none text-lg"
          type="text"
          placeholder="Employee Name"
        />
        {errors.name && (
          <h4 className="text-red-500 font-semibold -mt-3 -mb-2">
            {errors.name.message}
          </h4>
        )}
        <input
          {...register("email", { required: "Employee email is required!!" })}
          className="border p-2 rounded-lg outline-none text-lg"
          type="email"
          placeholder="Employee Email"
        />
        {errors.email && (
          <h4 className="text-red-500 font-semibold -mt-3 -mb-2">
            {errors.email.message}
          </h4>
        )}
        <input
          {...register("mobile", {
            required: "Employee mobile is required!!",
            minLength: {
              value: 10,
              message: "Minimum 10 digits required",
            },
            maxLength: {
              value: 10,
              message: "Maximum 10 digits allowed",
            },
          })}
          className="border p-2 rounded-lg outline-none text-lg"
          type="number"
          placeholder="Employee Mobile"
        />
        {errors.mobile && (
          <h4 className="text-red-500 font-semibold -mt-3 -mb-2">
            {errors.mobile.message}
          </h4>
        )}
        <input
          {...register("designation", {
            required: "Employee designation is required!!",
          })}
          className="border p-2 rounded-lg outline-none text-lg"
          type="text"
          placeholder="Employee Designation"
        />
        {errors.designation && (
          <h4 className="text-red-500 font-semibold -mt-3 -mb-2">
            {errors.designation.message}
          </h4>
        )}
        <input
          {...register("emp_id", { required: "Employee ID is required!!" })}
          className="border p-2 rounded-lg outline-none text-lg"
          type="text"
          placeholder="Employee ID"
        />
        {errors.emp_id && (
          <h4 className="text-red-500 font-semibold -mt-3 -mb-2">
            {errors.emp_id.message}
          </h4>
        )}
        <div className="flex justify-center gap-10">
          <div className="flex gap-2">
            <p className="font-semibold">Manager</p>
            <input
              {...register("role", { required: "Please select a role." })}
              type="radio"
              value="manager"
            />
          </div>
          <div className="flex gap-2">
            <p className="font-semibold">Employee</p>
            <input {...register("role")} type="radio" value="employee" />
          </div>
        </div>
        {errors.role && (
          <h4 className="text-red-500 font-semibold -mt-3 -mb-2">
            {errors.role.message}
          </h4>
        )}
        <button
          disabled={!isValid}
          className={`${!isValid ? "bg-gray-400" : "bg-blue-500"} px-2 py-1 rounded-lg w-[40%] m-auto`}
        >
          Add User
        </button>
      </form>
    </div>
  );
};

export default AddUserForm;
