// Purpose: Contains Booking service business logic kept separate from HTTP routing.
// Flow: Uses models or integrations, performs the operation, and returns a result or throws an application error.

const BookingModel = require("../models/booking.model");

const createBooking = async (bookingData) => {
  return await BookingModel.create(bookingData);
};

const getBookingById = async (bookingId) => {
  return await BookingModel.findById(bookingId)
    .populate("service")
    .populate("user")
    .populate("mentor");
};   

const updateBookingById = async (bookingId, bookingData) => {
  return await BookingModel.findByIdAndUpdate(bookingId, bookingData, {
    new: true,
  });
};

const getUsersBooking = async (userId) => {
  return await BookingModel.find({ user: userId });  
};

const getMentorBookings = async (mentorId) => {
  return await BookingModel.find({ mentor: mentorId });
};

module.exports = {
  createBooking,
  getBookingById,
  updateBookingById,
  getUsersBooking,
  getMentorBookings,
};
