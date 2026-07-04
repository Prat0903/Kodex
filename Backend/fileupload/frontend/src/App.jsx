import React, { useState } from "react";
import axios from "axios";

const App = () => {
  let [file, setFile] = useState(null);
  let [files, setFiles] = useState(null);

  console.log(files);

  let handleFileUpload = async () => {
    try {
      let formData = new FormData();

      for (let file of files) {
        formData.append("images", file);
      }

      let res = await axios.post(
        "http://localhost:3000/api/file/uploads",
        formData,
      );
      console.log("res", res);
    } catch (error) {
      console.log("Error in API", error);
    }
  };

  return (
    <div className="h-screen bg-black text-white p-5">
      <h1>File Upload</h1>

      {/* For single file upload */}

      {/* <input
        type="file"
        className="px-2 py-1 border mt-1 rounded-lg"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button
        onClick={handleFileUpload}
        className="ml-3 px-3 py-1 bg-blue-500 rounded-lg cursor-pointer"
      >
        Send File
      </button> */}

      {/* For multiple file upload */}

      <input
        type="file"
        multiple
        className="px-2 py-1 border mt-1 rounded-lg"
        onChange={(e) => {
          setFiles(e.target.files);
        }}
      />

      <button
        onClick={handleFileUpload}
        className="ml-3 px-3 py-1 bg-blue-500 rounded-lg cursor-pointer"
      >
        Send Files
      </button>
    </div>
  );
};

export default App;
