let express = require("express");
const upload = require("../config/multer");
const sendFiles = require("../config/imagekit");

let router = express.Router();

router.post("/upload-files", upload.array("images", 4), async (req, res) => {
  let files = req.files;

  // let uploadedFiles = await sendFiles(file.buffer, file.originalname);

  let uploadedFiles = await Promise.all(
    files.map((elem) => {
      return sendFiles(elem.buffer, elem.originalname);
    }),
  );

  console.log("uploaded file", uploadedFiles);
  return res.send(req.files);
});

module.exports = router;
