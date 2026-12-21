// Purpose: Defines the Mongoose document schema for Token model.
// Flow: Declares fields and behavior, creates the model, and exports it for database queries.

const mongoose = require("mongoose");

const tokenSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,   
      enum: ["refresh", "verify"],
      required: true,
    },
    expires: {
      type: Date,  
      required: true,
    },
    blacklisted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Token", tokenSchema);
