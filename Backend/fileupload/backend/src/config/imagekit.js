let Imagekit = require("imagekit");

let storageInstance = new Imagekit({
  publicKey: process.env.IK_PUBLIC,
  privateKey: process.env.IK_PRIVATE,
  urlEndpoint: process.env.IK_URL,
});

let fileUpload = async () => {
  try {
    let options = {
      file,
      fileName,
      folder: "Kodex",
    };

    return await storageInstance.upload(options);
  } catch (error) {
    console.log("Error in uploading files");
  }
};

module.exports = fileUpload;
