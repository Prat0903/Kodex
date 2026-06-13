let express = require("express");
const {
  registerUserController,
  loginUserController,
} = require("../controllers/auth.controller");

let router = express.Router();

router.post("/register", registerUserController);
router.post("/login", loginUserController);

module.exports = router;
