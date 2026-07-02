const { fileUploadService } = require("../services/file.service");

let fileUploadController = async (req, res) => {
  try {
    let file = req.file;

    let { newFile } = await fileUploadService(file);

    return res.status(201).json({
      message: "File uploaded successfully",
      file: newFile,
    });
  } catch (error) {
    console.log(error);
    throw new Error("Internal Server Error");
  }
};

module.exports = { fileUploadController };
