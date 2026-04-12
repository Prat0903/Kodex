import React from "react";
import { useNavigate } from "react-router";

const Login = () => {
  let navigate = useNavigate();

  return (
    <div>
      <h1>This is Login</h1>

      <p>
        Don't have an account?{" "}
        <span
          onClick={() => navigate("/auth/register")}
          style={{
            color: "cornflowerblue",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Register here
        </span>
      </p>
    </div>
  );
};

export default Login;
