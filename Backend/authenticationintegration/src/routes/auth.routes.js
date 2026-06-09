let express = require("express");
const { registerUserController } = require("../controllers/auth.controller");

let router = express.Router();

router.post("/register", registerUserController);

module.exports = router;
