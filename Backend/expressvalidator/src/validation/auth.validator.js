import { body } from "express-validator";
import { validateRequest } from "../utils/utils.js";

export let registerValidationRules = [
  body("email")
    .toLowerCase()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Provide a valid email address"),
  body("contact")
    .notEmpty()
    .withMessage("Contact number is required")
    .isMobilePhone("en-IN")
    .withMessage("Provide a valid contact number"),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be atleast 6 characters long"),
    validateRequest
];
