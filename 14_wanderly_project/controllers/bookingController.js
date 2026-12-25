import Booking from "../model/Booking.js";
import Trip from "../model/Trips.js";
import httpError from "../middleware/httpError.js";

// Add Booking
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

    // Save in MongoDB
    await newBooking.save();

    // Send MongoDB Booking ID to Frontend
    res.status(201).json({
      success: true,
      message: "Booking successfully",

      booking: {
        _id: newBooking._id,
        tripId: newBooking.tripId,
        fullName: newBooking.fullName,
        email: newBooking.email,
        mobile: newBooking.mobile,
        travelers: newBooking.travelers,
        travelDate: newBooking.travelDate,
        specialRequest: newBooking.specialRequest,
      },
    });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};

// Get My Bookings
const getMyBookings = async (req, res, next) => {
  try {
    const { email } = req.params;

    const bookings = await Booking.find({ email })
      .populate("tripId")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings,
    });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};

export { addBooking, getMyBookings };
