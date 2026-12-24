import express from "express";

import { addBooking, getMyBookings } from "../controllers/bookingController.js";

const router = express.Router();

// Add Booking
router.post("/add", addBooking);

// Get My Bookings
router.get("/my-bookings/:email", getMyBookings);

export default router;
