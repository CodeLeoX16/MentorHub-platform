// Purpose: Contains Auth service business logic kept separate from HTTP routing.
// Flow: Uses models or integrations, performs the operation, and returns a result or throws an application error.

const crypto = require("crypto");
const { OAuth2Client } = require("google-auth-library");
const UserModel = require("../models/user.model");
const otpService = require("./otp.service");
const ApiError = require("../helper/apiError");
const httpStatus = require("../util/httpStatus");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const createUser = async (data) => {
  const email = data.email.toLowerCase().trim();
  const existingUser = await UserModel.findOne({ email });

  if (existingUser) {
    if (existingUser.verified) {
      throw new ApiError(httpStatus.badRequest, "Email is already registered");
    }
    // Allow unverified user to re-attempt signup and get a fresh OTP
    existingUser.name = data.name;
    existingUser.username = data.username;
    existingUser.password = data.password;
    existingUser.role = data.role;
    await existingUser.save();
    await otpService.generateAndSendOtp(existingUser.email, existingUser.name);
    return existingUser;
  }

  const user = await UserModel.create({
    ...data,
    email,
    verified: false,
    authProvider: "local",
  });

  await otpService.generateAndSendOtp(user.email, user.name);
  return user;
};

const verifyUserOtp = async (email, otp) => {
  const user = await UserModel.findOne({ email: email.toLowerCase().trim() });
  if (!user) {
    throw new ApiError(httpStatus.notFound, "User not found");
  }

  await otpService.verifyOtp(user.email, otp);

  user.verified = true;
  await user.save();
  return user;
};

const resendUserOtp = async (email) => {
  const user = await UserModel.findOne({ email: email.toLowerCase().trim() });
  if (!user) {
    throw new ApiError(httpStatus.notFound, "No account found with this email");
  }
  if (user.verified) {
    throw new ApiError(httpStatus.badRequest, "Email is already verified");
  }

  await otpService.generateAndSendOtp(user.email, user.name);
};

const loginUserWithEmailAndPassword = async (email, password) => {
  const user = await UserModel.findOne({ email: email.toLowerCase().trim() }).select("+password");

  if (!user) {
    throw new ApiError(httpStatus.unauthorized, "Incorrect email or password");
  }

  if (user.authProvider === "google" && !user.password) {
    throw new ApiError(
      httpStatus.badRequest,
      "This account uses Google Sign-In. Please continue with Google."
    );
  }

  if (!(await user.isPasswordMatch(password))) {
    throw new ApiError(httpStatus.unauthorized, "Incorrect email or password");
  }

  if (!user.verified) {
    await otpService.generateAndSendOtp(user.email, user.name);
    throw new ApiError(
      httpStatus.forbidden,
      "Email not verified. A new verification code has been sent to your email."
    );
  }

  return user;
};

const generateUniqueUsername = async (baseName, email) => {
  const sanitized = (baseName || email.split("@")[0])
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 14) || "user";

  let candidate = sanitized;
  while (await UserModel.exists({ username: candidate })) {
    const suffix = crypto.randomInt(100, 9999);
    candidate = `${sanitized}${suffix}`;
  }
  return candidate;
};

const loginWithGoogle = async (credential, role = "student") => {
  if (!credential) {
    throw new ApiError(httpStatus.badRequest, "Google credential token is required");
  }

  let payload;
  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    payload = ticket.getPayload();
  } catch (err) {
    throw new ApiError(httpStatus.unauthorized, "Invalid or expired Google token");
  }

  const email = payload.email.toLowerCase().trim();
  let user = await UserModel.findOne({ email });

  if (user) {
    // Link Google ID and mark verified if user previously signed up locally
    let needsSave = false;
    if (!user.googleId) {
      user.googleId = payload.sub;
      needsSave = true;
    }
    if (!user.verified && payload.email_verified) {
      user.verified = true;
      needsSave = true;
    }
    if (!user.photoUrl && payload.picture) {
      user.photoUrl = payload.picture;
      needsSave = true;
    }
    if (needsSave) await user.save();
    return user;
  }

  const username = await generateUniqueUsername(payload.name, email);
  user = await UserModel.create({
    name: payload.name || email.split("@")[0],
    username,
    email,
    photoUrl: payload.picture || "",
    googleId: payload.sub,
    authProvider: "google",
    verified: true,
    role: ["mentor", "student"].includes(role) ? role : "student",
  });

  return user;
};

module.exports = {
  createUser,
  verifyUserOtp,
  resendUserOtp,
  loginUserWithEmailAndPassword,
  loginWithGoogle,
};