import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  let {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });

  let { userRegister } = useAuth();

  let handleFormSubmit = async (data) => {
    let response = await userRegister(data);
    if (response) {
      alert("User regsitered");
      reset();
      navigate(`/home/${response.user.username}`)
    }
  };

  let navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#1c1c1c] border border-gray-800 rounded-2xl p-8">
        <h1 className="text-white text-2xl font-bold mb-1">Create account</h1>
        <p className="text-gray-500 text-sm mb-8">
          Starting creating your Link
        </p>

        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          noValidate
          className="space-y-4"
        >
          {/* Username */}
          <div>
            <input
              type="text"
              placeholder="Username"
              {...register("username", {
                required: "Username is required",
                minLength: { value: 3, message: "Minimum 3 characters" },
              })}
              className="w-full bg-[#252525] border border-gray-700 text-gray-300 placeholder-gray-500 rounded-xl py-3.5 px-4 text-sm outline-none focus:border-[#c8f135] transition-colors"
            />
            {errors.username && (
              <p className="text-red-400 text-xs mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Email address"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email",
                },
              })}
              className="w-full bg-[#252525] border border-gray-700 text-gray-300 placeholder-gray-500 rounded-xl py-3.5 px-4 text-sm outline-none focus:border-[#c8f135] transition-colors"
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Password"
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
              className="w-full bg-[#252525] border border-gray-700 text-gray-300 placeholder-gray-500 rounded-xl py-3.5 px-4 text-sm outline-none focus:border-[#c8f135] transition-colors"
            />
            {errors.password && (
              <p className="text-red-400 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!isValid}
            className={`w-full ${isValid ? "bg-[#c8f135] text-black hover:bg-[#d4f54d]" : "bg-gray-700 text-gray-400 cursor-not-allowed"} font-bold text-sm rounded-xl py-3.5 flex items-center justify-center gap-2 transition-colors mt-2`}
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/")}
            className="text-[#c8f135] font-semibold hover:underline"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
