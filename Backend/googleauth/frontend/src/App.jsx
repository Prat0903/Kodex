import React from "react";

const App = () => {
  let handleLoginWithGoogle = () => {
    window.location.href = "http://localhost:3000/api/auth/google";
  };

  return (
    <div className="h-screen bg-[#444] text-white p-5">
      <h1>Integrating Google OAuth Sign in</h1>
      <button
        onClick={handleLoginWithGoogle}
        className="px-3 py-1 border border-gray-400 mt-2 rounded cursor-pointer"
      >
        Sign in with Google
      </button>
    </div>
  );
};

export default App;
