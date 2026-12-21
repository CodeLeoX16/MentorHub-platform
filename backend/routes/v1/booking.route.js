// Purpose: Defines the Booking route HTTP routes and maps them to validation/controller modules.
// Flow: Imports route dependencies, registers endpoints, and exports the router or route table.

const express = require("express");
const bookingController = require("../../controllers/booking.controller");
const asyncHandler = require("../../helper/asyncHandler");
const validate = require("../../middleware/validate");

const auth = require("../../middleware/auth");
const {
  initiateBookingValidation,
  confirmBookingValidation,
} = require("../../validations/booking.validation");

const router = express.Router();

router.post(
  "/initiate-booking",
  validate(initiateBookingValidation),
  auth.protect,
  asyncHandler(bookingController.initiateBookingAndPayment)
);
   
router.post(
  "/confirm-booking",
  validate(confirmBookingValidation),
  auth.protect,
  asyncHandler(bookingController.confirmBooking)
);

router.get("/", auth.protect, asyncHandler(bookingController.getBookings));

router.get(
  "/mentor",
  auth.protect,
  auth.restrictTo("mentor"),
  asyncHandler(bookingController.getMentorBookings)
);

module.exports = router;
    