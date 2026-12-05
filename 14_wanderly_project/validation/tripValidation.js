import Joi from "joi";

const tripSchema = Joi.object({
  name: Joi.string().min(3).required(),

  destination: Joi.string().required(),

  price: Joi.number().positive().required(),

  duration: Joi.string().required(),

  rating: Joi.number().min(0).max(5),

  difficulty: Joi.string().valid("Easy", "Medium", "Hard").required(),

  image: Joi.string().uri().required(),

  overview: Joi.string().required(),

  highlights: Joi.array().items(Joi.string()),

  itinerary: Joi.array().items(
    Joi.object({
      day: Joi.number().required(),
      title: Joi.string().required(),
      description: Joi.string().required(),
    }),
  ),

  inclusions: Joi.array().items(Joi.string()),

  exclusions: Joi.array().items(Joi.string()),

  bestTimeToVisit: Joi.string().required(),
});

export default tripSchema;
