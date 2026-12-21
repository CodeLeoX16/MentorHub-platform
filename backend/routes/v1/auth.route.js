// Purpose: Defines the Auth route HTTP routes and maps them to validation/controller modules.
// Flow: Imports route dependencies, registers endpoints, and exports the router or route table.

const express = require("express");
const authController = require("../../controllers/auth.controller");
const asyncHandler = require("../../helper/asyncHandler");
const validate = require("../../middleware/validate");
const {
  signUpValidation,
  signInValidation,
  verifyOtpValidation,
  resendOtpValidation,
  googleAuthValidation,
} = require("../../validations/auth.validation");

const router = express.Router();

router.post("/signup", validate(signUpValidation), asyncHandler(authController.signUp));
router.post("/verify-otp", validate(verifyOtpValidation), asyncHandler(authController.verifyOtp));
router.post("/resend-otp", validate(resendOtpValidation), asyncHandler(authController.resendOtp));
router.post("/signin", validate(signInValidation), asyncHandler(authController.signIn));
router.post("/google", validate(googleAuthValidation), asyncHandler(authController.googleAuth));
router.post("/refresh-token", asyncHandler(authController.refreshToken));
router.post("/signout", asyncHandler(authController.signOut));

module.exports = router;