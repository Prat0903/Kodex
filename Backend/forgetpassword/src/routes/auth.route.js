let express = require("express");
const {
  regsiterController,
  loginController,
} = require("../controllers/auth.controller");

let router = express.Router();

router.post("/register", regsiterController);
router.post("/login", loginController);

module.exports = router;
