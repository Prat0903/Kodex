const {
  fileUploadService,
  filesUploadService,
} = require("../services/file.service");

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

let filesUploadController = async (req, res) => {
  try {
    let files = req.files;

    let { newFiles } = await filesUploadService(files);

    return res.status(201).json({
      message: "Files uploaded successfully",
      files: newFiles,
    });
  } catch (error) {
    console.log(error);
    throw new Error("Internal Server Error");
  }
};

module.exports = { fileUploadController, filesUploadController };
