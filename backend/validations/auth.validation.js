// Purpose: Defines Joi request-validation rules for Auth validation.
// Flow: Exports schemas used by route middleware before requests reach controllers.

const Joi = require("joi");

const signUpValidation = Joi.object().keys({
  name: Joi.string().required().trim(),
  username: Joi.string().required().trim(),
  email: Joi.string().required().email().trim(),
  password: Joi.string().required().min(8),
  role: Joi.string().valid("mentor", "student").required(),
  profile: Joi.object({
    expertise: Joi.array().items(Joi.string()).optional(),
    interests: Joi.array().items(Joi.string()).optional(),
    experience: Joi.string().optional(),
  }).optional(),
});

const signInValidation = Joi.object().keys({
  email: Joi.string().required().email().trim(),
  password: Joi.string().required(),
});

const verifyOtpValidation = Joi.object().keys({
  email: Joi.string().required().email().trim(),
  otp: Joi.string().length(6).pattern(/^\d+$/).required(),
});

const resendOtpValidation = Joi.object().keys({
  email: Joi.string().required().email().trim(),
});

const googleAuthValidation = Joi.object().keys({
  credential: Joi.string().required(),
  role: Joi.string().valid("mentor", "student").optional(),
});

module.exports = {
  signUpValidation,
  signInValidation,
  verifyOtpValidation,
  resendOtpValidation,
  googleAuthValidation,
};