import Booking from "../model/Booking.js";
import Trip from "../model/Trips.js";
import httpError from "../middleware/httpError.js";

const addBooking = async (req, res, next) => {
  try {
    const {
      tripId,
      fullName,
      email,
      mobile,
      travelers,
      travelDate,
      specialRequest,
    } = req.body;

    // Check Trip Exists
    const tripData = await Trip.findById(tripId);

    if (!tripData) {
      return next(new httpError("Trip not found", 404));
    }

    // Create Booking
    const newBooking = new Booking({
      tripId,
      fullName,
      email,
      mobile,
      travelers,
      travelDate,
      specialRequest,
    });

    await newBooking.save();

    res.status(201).json({
      success: true,
      message: "Booking successfully",
      newBooking,
    });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};

export { addBooking };
