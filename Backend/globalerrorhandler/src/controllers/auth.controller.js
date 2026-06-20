const { registerService } = require("../services/auth.service");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

let registerController = asyncHandler(async (req, res) => {
  let user = await registerService(req.body);

  return res
    .status(201)
    .json(new ApiResponse("User registered successfully", user));
});

module.exports = {
  registerController,
};
