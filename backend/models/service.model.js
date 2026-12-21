// Purpose: Defines the Mongoose document schema for Service model.
// Flow: Declares fields and behavior, creates the model, and exports it for database queries.

const { Schema, model } = require("mongoose");

const serviceSchema = new Schema(
  {
    mentor: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true, // Each service is linked to a mentor
    },
    name: {
      type: Schema.Types.String,
      required: true,
      trim: true,
    },
    description: {
      type: Schema.Types.String,
      required: true,
      trim: true,   
    },
    duration: {
      type: Schema.Types.Number,
      required: true, // Duration in minutes
    },
    price: {
      type: Schema.Types.Number,
      required: true,
    },
    active: {
      type: Schema.Types.Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const ServiceModel = model("Service", serviceSchema);

module.exports = ServiceModel;
   