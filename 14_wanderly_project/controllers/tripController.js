import httpError from "../middleware/httpError.js";
import Trip from "../model/Trips.js";

const addTrip = async (req, res, next) => {
  try {
    const {
      name,
      destination,
      price,
      duration,
      rating,
      difficulty,
      image,
      overview,
      highlights,
      itinerary,
      inclusions,
      exclusions,
      bestTimeToVisit,
    } = req.body;

    const newTrip = new Trip({
      name,
      destination,
      price,
      duration,
      rating,
      difficulty,
      image,
      overview,
      highlights,
      itinerary,
      inclusions,
      exclusions,
      bestTimeToVisit,
    });

    await newTrip.save();
    res
      .status(201)
      .json({ success: true, message: "trip data successfully", newTrip });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};

const GetAllTrips = async (req, res, next) => {
  try {
    const trips = await Trip.find({});

    res.status(200).json({
      success: true,
      total: trips.length,
      message: "trip data fetched successfully",
      trips,
    });
  } catch (error) {
    next(new httpError(error.message, 500));
  }
};

const DeleteId = async (req, res, next) => {
  try {
    const { id } = req.params;

    const tripData = await Trip.findByIdAndDelete(id);

    if (!tripData) {
      return next(new httpError("trip not found with this is", 404));
    }

    res
      .status(200)
      .json({ success: true, message: "trup delete successfully" });
  } catch (error) {
    next(new httpError("invalid trip id", 400));
  }
};

const getTripId = async (req, res, next) => {
  try {
    const { id } = req.params;

    const tripData = await Trip.findById(id);

    if (!tripData) {
      return next(new httpError("trip not found with this id", 404));
    }

    res
      .status(200)
      .json({ success: true, message: "Trip found successfully", tripData });
  } catch (error) {
    next(new httpError("invalid trip id", 400));
  }
};

const updateTrip = async (req, res, next) => {
  try {
    const { id } = req.params;
    const tripData = await Trip.findById(id);

    if (!tripData) {
      return next(new httpError("trip not found with this id", 404));
    }

    const updates = Object.keys(req.body);

    const allowedFields = [
      "name",
      "destination",
      "price",
      "duration",
      "rating",
      "difficulty",
      "image",
      "overview",
      "highlights",
      "itinerary",
      "inclusions",
      "exclusions",
      "bestTimeToVisit",
    ];

    const isValidUpdate = updates.every((field) => {
      return allowedFields.includes(field);
    });

    if (!isValidUpdate || updates.length === 0) {
      return next(new httpError("invalid updates fields", 400));
    }

    updates.forEach((update) => {
      tripData[update] = req.body[update];
    });

    await tripData.save();

    res
      .status(200)
      .json({ success: true, message: "Trip updates successfully", tripData });
  } catch (error) {
    next(new httpError(error.message, 400));
  }
};

export { addTrip, GetAllTrips, DeleteId, getTripId, updateTrip };
