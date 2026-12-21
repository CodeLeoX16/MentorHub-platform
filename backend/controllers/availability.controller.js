// Purpose: Handles Availability controller HTTP requests and coordinates services or models.
// Flow: Reads request input, calls business logic, and sends a response or forwards errors.

const ApiError = require("../helper/apiError");
const availabilityService = require("../services/availability.service");
const httpStatus = require("../util/httpStatus");

// Creates availability once for the logged-in user; rejects duplicates with 400
const createAvailability = async (req, res, next) => {
  const userId = req.user._id;
  const availabilityData = req.body;

  const existingAvailability = await availabilityService.getAvailability(
    userId
  );   

  if (existingAvailability) {
    return next(
      new ApiError(httpStatus.badRequest, "Availability already exists")
    );
  }

  const availability = await availabilityService.createAvailability(
    userId,
    availabilityData
  );

  res.status(httpStatus.created).json({   
    success: true,
    message: "Availability created successfully",
    availability,
  });
};

// Fetches the current user's availability or forwards a 404 error if missing
const getAvailability = async (req, res, next) => {
  const userId = req.user._id;

  const availability = await availabilityService.getAvailability(userId);

  if (!availability) {
    return next(new ApiError(httpStatus.notFound, "Availability not found"));
  }

  res.status(httpStatus.ok).json({
    success: true,
    availability,
  });
};

// Updates and returns the current user's availability schedule
const updateAvailability = async (req, res, next) => {
  const userId = req.user._id;
  const availabilityData = req.body;

  const availability = await availabilityService.updateAvailability(
    userId,
    availabilityData
  );

  res.status(httpStatus.ok).json({
    success: true,
    message: "Availability updated successfully",
    availability,
  });
};

// Computes a mentor's bookable slots for the next 14 days (default 30-min duration)
const getNext14DaysAvailability = async (req, res, next) => {
  const mentorId = req.params.mentorId;
  const durationInMinutes = req.query.durationInMinutes || 30;

  const availability =
    await availabilityService.getMentorAvailabilityForNext14Days(
      mentorId,
      durationInMinutes
    );

  res.status(httpStatus.ok).json({
    success: true,
    availability,
  });
};

// Admin: fetches any mentor's availability or forwards 404 if not found
const adminGetAvailability = async (req, res, next) => {
  const mentorId = req.params.mentorId;
  const availability = await availabilityService.getAvailability(mentorId);
  if (!availability) {
    return next(new ApiError(httpStatus.notFound, "Availability not found"));
  }
  res.status(httpStatus.ok).json({ success: true, availability });
};

// Admin: updates and returns any mentor's availability schedule
const adminUpdateAvailability = async (req, res, next) => {
  const mentorId = req.params.mentorId;
  const availabilityData = req.body;
  const availability = await availabilityService.updateAvailability(
    mentorId,
    availabilityData
  );
  res.status(httpStatus.ok).json({
    success: true,
    message: "Availability updated successfully",
    availability,
  });
};

module.exports = {
  createAvailability,
  getAvailability,
  updateAvailability,
  getNext14DaysAvailability,
  adminGetAvailability,
  adminUpdateAvailability,
};