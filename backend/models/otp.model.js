// Purpose: Defines the Mongoose document schema for Otp model.
// Flow: Declares fields and behavior, creates the model, and exports it for database queries.

const { Schema, model } = require("mongoose");

const otpSchema = new Schema({
  email: {
    type: Schema.Types.String,
    required: true,
    lowercase: true,
    trim: true,
    index: true,
  },
  otpHash: {
    type: Schema.Types.String,
    required: true,
  },
  expiresAt: {
    type: Schema.Types.Date,
    required: true,
    index: { expires: 0 }, // MongoDB automatically deletes document once expiresAt is reached
  },
});

const OtpModel = model("Otp", otpSchema);
module.exports = OtpModel;