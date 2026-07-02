let express = require("express");
const upload = require("../config/multer");
const { fileUploadController } = require("../controllers/file.controller");

let router = express.Router();

router.post("/upload", upload.single("image"), fileUploadController);

module.exports = router;
