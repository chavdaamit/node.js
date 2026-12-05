import express from "express";
import validateTrip from "../middleware/validateTrip.js";

import {
  addTrip,
  GetAllTrips,
  DeleteId,
  getTripId,
  updateTrip,
} from "../controllers/tripController.js";

const router = express.Router();

router.post("/add", validateTrip, addTrip);

router.get("/getAllTrip", GetAllTrips);

router.delete("/DeleteTrip/:id", DeleteId);

router.get("/getTripById/:id", getTripId);

router.put("/updateTrip/:id", updateTrip);
export default router;
