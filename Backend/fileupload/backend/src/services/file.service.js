const fileUpload = require("../config/imagekit");
const FileModel = require("../models/file.model");

let fileUploadService = async (file) => {
  if (!file) throw new Error("File not found");

  let uploadedFile = await fileUpload(file.buffer, file.originalname);

  let newFile = await FileModel.create({
    images: uploadedFile.url,
    name: "Demo",
  });

  return {
    newFile,
  };
};

module.exports = { fileUploadService };
