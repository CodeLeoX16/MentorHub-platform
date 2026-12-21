// Purpose: Defines the Mongoose document schema for User model.
// Flow: Declares fields and behavior, creates the model, and exports it for database queries.

const bcrypt = require("bcrypt");
const { Schema, model } = require("mongoose");

const userSchema = new Schema(
  {
    photoUrl: {
      type: Schema.Types.String,
      default: "",
    },
    name: {
      type: Schema.Types.String,
      required: true,
      trim: true,
    },
    username: {
      type: Schema.Types.String,
      required: true,
      trim: true,
      unique: true,
    },
    email: {
      type: Schema.Types.String,
      unique: true,
      required: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: Schema.Types.String,
      required: function () {
        return this.authProvider === "local";
      },
      select: false,
    },
    authProvider: {
      type: Schema.Types.String,
      enum: ["local", "google"],
      default: "local",
    },
    googleId: {
      type: Schema.Types.String,
      default: null,
    },
    verified: {
      type: Schema.Types.Boolean,
      default: false,
    },
    role: {
      type: Schema.Types.String,
      enum: ["mentor", "student", "admin", "analyst", "viewer"],
      default: null,
    },
    profile: {
      tags: { type: [Schema.Types.String], default: [] },
      title: { type: Schema.Types.String, default: "" },
      bio: { type: Schema.Types.String, default: "" },
      college: { type: Schema.Types.String, default: "" },
      social: {
        linkedin: { type: Schema.Types.String, default: "" },
        github: { type: Schema.Types.String, default: "" },
        twitter: { type: Schema.Types.String, default: "" },
        facebook: { type: Schema.Types.String, default: "" },
        instagram: { type: Schema.Types.String, default: "" },
      },
    },
  },
  { timestamps: true }
);

userSchema.methods.isPasswordMatch = async function (password) {
  if (!this.password) return false;
  return bcrypt.compare(password, this.password);
};

userSchema.pre("save", async function (next) {
  if (this.isModified("password") && this.password) {
    this.password = await bcrypt.hash(this.password, 8);
  }
  next();
});

userSchema.index({ email: 1 });

const UserModel = model("User", userSchema);
module.exports = UserModel;