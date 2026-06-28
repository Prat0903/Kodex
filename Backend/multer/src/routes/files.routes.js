let express = require("express");
const upload = require("../config/multer");

let router = express.Router();

router.post("/upload-files", upload.single("image"), (req, res) => {
  return res.send(req.file);
});

module.exports = router;

