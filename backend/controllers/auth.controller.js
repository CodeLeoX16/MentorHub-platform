const userService = require("../services/auth.service");
const httpStatus = require("../util/httpStatus");
const tokenService = require("../services/token.service");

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

const resendOtp = async (req, res) => {
  const { email } = req.body;
  await userService.resendUserOtp(email);

  return res.status(httpStatus.ok).json({
    message: "A new verification code has been sent to your email",
  });
};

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

const refreshToken = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return res.status(httpStatus.badRequest).json({ message: "Missing refreshToken" });
  }

  const tokens = await tokenService.refreshAuth(refreshToken);
  return res.status(httpStatus.ok).json({ message: "Token refreshed", tokens });
};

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