import tripSchema from "../validation/tripValidation.js";
import httpError from "./httpError.js";

const validateTrip = (req, res, next) => {
  const { error } = tripSchema.validate(req.body, {
    abortEarly: false,
  });

  if (error) {
    return next(
      new httpError(error.details.map((err) => err.message).join(", "), 400),
    );
  }

  next();
};

export default validateTrip;
