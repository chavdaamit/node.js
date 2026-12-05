  import express from "express";
  import cors from "cors";
  import httpError from "./middleware/httpError.js";
  import connectDb from "./config/db.js";
  import dotenv from "dotenv";
  import router from "./routes/tripRoutes.js";

  dotenv.config({ path: "./.env" });
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use("/trips", router);

  app.use("/", (req, res) => {
    res.send("hello form server");
  });

  app.use((req, res, next) => {
    return next(new httpError("request routes not found"));
  });

  app.use((error, req, res, next) => {
    if (res.headersSent) {
      return next(new httpError(error.message));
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
        throw new Error("faild to connectDb");
      }

      app.listen(port, (err) => {
        if (err) {
          console.log(err.message);
        }
        console.log(`server running on form port ${port}`);
      });
    } catch (error) {
      console.log(error.message);
      process.exit(1);
    }
  }

  serverstart();
