// Purpose: Defines Index configuration.
// Flow: Reads environment or static settings and exports values used during startup.

// Load environment variables from the .env file into process.env
require("dotenv").config();

module.exports = {
  // Server port where the Express app will listen
  PORT: process.env.PORT,

  // MongoDB connection string used by db.js
  DB_URL: process.env.DB_URL,

  // Base route prefix for all API endpoints (defaults to "/v1" if unset)
  PREFIX: process.env.PREFIX || "/v1",

  // JWT settings for authentication, email verification, and token refresh
  jwt: {
    // Secret key to sign/verify short-lived access tokens (fallback used if env missing)
    accessSecret: process.env.JWT_ACCESS_SECRET || "random-secret",
    // Access token lifetime in minutes
    accessExpirationMinutes: process.env.JWT_ACCESS_EXPIRATION_MINUTES || 30,
    // Secret key for email/account verification tokens
    verificationSecret: process.env.JWT_VERIFICATION_SECRET || "random-secret",
    // Verification token lifetime in minutes
    verificationExpirationMinutes:
      process.env.JWT_VERIFICATION_EXPIRATION_MINUTES || 5,
    // Secret key to sign/verify long-lived refresh tokens
    refreshSecret: process.env.JWT_REFRESH_SECRET || "random-refresh-secret",
    // Refresh token lifetime in days
    refreshExpirationDays: process.env.JWT_REFRESH_EXPIRATION_DAYS || 30,
  },

  // Cloudinary credentials for image/media uploads
  cloudinary: {   
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  },

  // SMTP configuration for sending transactional emails (e.g., Nodemailer)
  email: {
    // Mail server hostname (e.g., smtp.gmail.com)
    host: process.env.SMTP_HOST,
    // Convert port from string to number (debug tip: becomes NaN if SMTP_PORT is missing)
    port: Number(process.env.SMTP_PORT),
    auth: {
      // SMTP login username/email
      user: process.env.SMTP_USERNAME,
      // Strip all whitespace from app passwords (optional chaining avoids crash if undefined)
      pass: process.env.SMTP_PASSWORD?.replace(/\s+/g, ""),
    },
    // Default "From" sender address shown on outgoing emails
    from: process.env.EMAIL_FROM,
  },

  // Razorpay payment gateway API keys
  razorpay: {
    key_id: process.env.RAZORPAY_KEY_ID,   
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  },

  // Google OAuth client ID for Google Sign-In verification
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
  },

  // Zoom Server-to-Server OAuth credentials for automated meeting creation
  zoom: {
    accountId: process.env.ZOOM_ACCOUNT_ID,
    clientId: process.env.ZOOM_CLIENT_ID,
    clientSecret: process.env.ZOOM_CLIENT_SECRET,
  },
};