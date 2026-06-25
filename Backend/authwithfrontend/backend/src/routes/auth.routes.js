let express = require("express");
const {
  registerController,
  loginController,
} = require("../controllers/auth.controller");
const { authMiddlware } = require("../middlewares/auth.middleware");

let router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);

router.get("/me", authMiddlware, (req, res) => {
  return res.status(200).json({
    message: "Currently loggedin user",
    user: req.user,
  });
});

router.get("/logout", (req, res) => {
  res.clearCookie("token");
  return res.status(200).json({
    message: "User logged out",
  });
});

module.exports = router;
