// Purpose: Contains Otp service business logic kept separate from HTTP routing.
// Flow: Uses models or integrations, performs the operation, and returns a result or throws an application error.

const crypto = require("crypto");
const OtpModel = require("../models/otp.model");
const emailService = require("./email.service");
const ApiError = require("../helper/apiError");
const httpStatus = require("../util/httpStatus");

const hashOtp = (otp) =>
  crypto.createHash("sha256").update(String(otp)).digest("hex");

const generateAndSendOtp = async (email, name) => {
  const normalizedEmail = email.toLowerCase().trim();
  const otp = crypto.randomInt(100000, 999999).toString();
  const otpHash = hashOtp(otp);
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

  // Remove any existing OTP for this email before creating a fresh one
  await OtpModel.deleteMany({ email: normalizedEmail });
  await OtpModel.create({ email: normalizedEmail, otpHash, expiresAt });

  const mailResult = await emailService.sendOtpMail(normalizedEmail, name, otp);
  if (!mailResult.success) {
    throw new ApiError(httpStatus.internalServerError, "Failed to send verification email");
  }
};

const verifyOtp = async (email, otp) => {
  const normalizedEmail = email.toLowerCase().trim();
  const record = await OtpModel.findOne({ email: normalizedEmail });

  if (!record) {
    throw new ApiError(httpStatus.badRequest, "OTP expired or not found. Please request a new one.");
  }

  if (record.expiresAt < new Date()) {
    await OtpModel.deleteOne({ _id: record._id });
    throw new ApiError(httpStatus.badRequest, "OTP has expired. Please request a new one.");
  }

  if (record.otpHash !== hashOtp(otp)) {
    throw new ApiError(httpStatus.badRequest, "Invalid OTP code.");
  }

  // Consume OTP after successful match
  await OtpModel.deleteMany({ email: normalizedEmail });
  return true;
};

module.exports = {
  generateAndSendOtp,
  verifyOtp,
};