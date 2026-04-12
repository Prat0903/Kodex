import React from "react";
import { useNavigate } from "react-router";

const Register = () => {
  let navigate = useNavigate();
  return (
    <div>
      <h1>This is Register</h1>

      <p>
        Already have an account,{" "}
        <span
          onClick={() => navigate("/auth")}
          style={{
            color: "cornflowerblue",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Login here
        </span>
      </p>
    </div>
  );
};

export default Register;
