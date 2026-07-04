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

let filesUploadService = async (files) => {
  if (!files) throw new Error("Files not found");

  let uploadedFiles = await Promise.all(
    files.map((elem) => {
      return fileUpload(elem.buffer, elem.originalname);
    }),
  );

  let newFiles = await FileModel.create({
    images: uploadedFiles.map((elem) => elem.url),
    name: "Sample",
  });

  return { newFiles };
};

module.exports = { fileUploadService, filesUploadService };
