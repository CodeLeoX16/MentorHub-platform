// Purpose: Defines the Mongoose document schema for Transaction model.
// Flow: Declares fields and behavior, creates the model, and exports it for database queries.

const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      enum: ["income", "expense"],
      required: true,
    },
    category: {
      type: String,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
    notes: {
      type: String,  
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);
   