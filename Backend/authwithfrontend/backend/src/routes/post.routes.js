let express = require("express");
const { authMiddlware } = require("../middlewares/auth.middleware");

let router = express.Router();

router.get("/", authMiddlware, (req, res) => {
  try {
    console.log("req user -->", req.user);
    return res.send("This is middleware");
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

module.exports = router;
