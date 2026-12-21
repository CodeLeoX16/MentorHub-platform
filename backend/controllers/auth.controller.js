// Purpose: Handles Auth controller HTTP requests and coordinates services or models.
// Flow: Reads request input, calls business logic, and sends a response or forwards errors.

const userService = require("../services/auth.service");
const httpStatus = require("../util/httpStatus");
const tokenService = require("../services/token.service");

// Registers a new user, triggers OTP email verification, and strips password before responding
const signUp = async (req, res) => {
  const { name, email, password, username, role } = req.body;

  const user = await userService.createUser({
    name,
    email,
    password,
    username,
    role,
  });

  user.password = undefined;

  return res.status(httpStatus.created).json({
    message: "Verification code sent to your email",
    requiresVerification: true,
    email: user.email,
  });
};

// Verifies the signup OTP, issues access/refresh tokens, and returns the sanitized user
const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  const user = await userService.verifyUserOtp(email, otp);
  const tokens = await tokenService.generateAuthTokens(user);
  user.password = undefined;

  return res.status(httpStatus.ok).json({
    message: "Email verified successfully",
    tokens,
    user,
  });
};

// Sends a fresh verification OTP to the requested email address
const resendOtp = async (req, res) => {
  const { email } = req.body;
  await userService.resendUserOtp(email);

  return res.status(httpStatus.ok).json({
    message: "A new verification code has been sent to your email",
  });
};

// Authenticates email/password credentials and returns auth tokens with user profile
const signIn = async (req, res) => {
  const { email, password } = req.body;

  const user = await userService.loginUserWithEmailAndPassword(email, password);
  const tokens = await tokenService.generateAuthTokens(user);
  user.password = undefined;

  return res.status(httpStatus.ok).json({
    message: "User signed in successfully",
    tokens,
    user,
  });
};

// Validates a Google credential, signs in or creates the user, and issues tokens
const googleAuth = async (req, res) => {
  const { credential, role } = req.body;

  const user = await userService.loginWithGoogle(credential, role);
  const tokens = await tokenService.generateAuthTokens(user);
  user.password = undefined;

  return res.status(httpStatus.ok).json({
    message: "Signed in with Google successfully",
    tokens,
    user,
  });
};

// Rotates or refreshes session tokens after checking that refreshToken is present
const refreshToken = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return res.status(httpStatus.badRequest).json({ message: "Missing refreshToken" });
  }

  const tokens = await tokenService.refreshAuth(refreshToken);
  return res.status(httpStatus.ok).json({ message: "Token refreshed", tokens });
};

// Revokes the provided refresh token (if any) to end the user's session
const signOut = async (req, res) => {
  const { refreshToken } = req.body;
  if (refreshToken) {
    await tokenService.revokeRefreshToken(refreshToken);
  }
  return res.status(httpStatus.ok).json({ message: "Signed out" });
};

module.exports = {
  signUp,
  verifyOtp,
  resendOtp,
  signIn,
  googleAuth,
  refreshToken,
  signOut,
};