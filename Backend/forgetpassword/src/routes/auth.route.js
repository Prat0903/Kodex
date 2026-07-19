let express = require("express");
const {
  regsiterController,
  loginController,
  forgetPasswordController,
  resetPasswordController,
  updatePasswordController,
  logoutController,
} = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");

let router = express.Router();

router.post("/register", regsiterController);
router.post("/login", loginController);
router.post("/forget-password", forgetPasswordController);
router.get("/reset-password/:token", resetPasswordController);
router.post("/update-password/:userId", updatePasswordController);
router.get("/logout", logoutController);

router.get("/dashboard", authMiddleware, (req, res) => {
  try {
    console.log("Middleware working!!");
    return res.send("ok");
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

module.exports = router;
