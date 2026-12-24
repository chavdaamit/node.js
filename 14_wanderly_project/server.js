import express from "express";
import cors from "cors";
import httpError from "./middleware/httpError.js";
import connectDb from "./config/db.js";
import dotenv from "dotenv";

import router from "./routes/tripRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";

dotenv.config({ path: "./.env" });

const app = express();

app.use(cors());
app.use(express.json());

// Trip Routes
app.use("/trips", router);

// Booking Routes
app.use("/booking", bookingRouter);

// Home Route
app.get("/", (req, res) => {
  res.send("hello from server");
});

// Not Found Middleware
app.use((req, res, next) => {
  return next(new httpError("request routes not found", 404));
});

// Error Handling Middleware
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  res
    .status(error.Statuscode || 500)
    .json({ message: error.message || "internal server error" });
});

const port = 5000;

async function serverstart() {
  try {
    const connect = await connectDb();

    if (!connect) {
      throw new Error("failed to connectDb");
    }

    app.listen(port, (err) => {
      if (err) {
        console.log(err.message);
      }

      console.log(`server running on port ${port}`);
    });
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
}

serverstart();
