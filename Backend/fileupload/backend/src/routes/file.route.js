let express = require("express");
const upload = require("../config/multer");
const {
  fileUploadController,
  filesUploadController,
} = require("../controllers/file.controller");

let router = express.Router();

router.post("/upload", upload.single("image"), fileUploadController);
router.post("/uploads", upload.array("images", 5), filesUploadController);

module.exports = router;
