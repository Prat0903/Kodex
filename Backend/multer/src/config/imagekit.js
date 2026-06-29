let Imagekit = require("imagekit");

let storageInstance = new Imagekit({
  publicKey: "public_DrM+MrNOs16LuBhjul9HkvOxQtY=",
  privateKey: "private_Hf9GOf/qc197oYR4/ZgxZDOHmrA=",
  urlEndpoint: "https://ik.imagekit.io/6fuzpqh20",
});

let sendFiles = async (file, fileName) => {
  let options = {
    file,
    fileName,
  };

  return await storageInstance.upload(options);
};

module.exports = sendFiles;
