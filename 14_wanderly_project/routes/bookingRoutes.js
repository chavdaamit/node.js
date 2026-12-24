import express from "express";

import { addBooking } from "../controllers/bookingController.js";

const router = express.Router();

// Add Booking
router.post("/add", addBooking);

export default router;
