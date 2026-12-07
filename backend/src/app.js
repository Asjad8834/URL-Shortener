import express from "express";
import cors from "cors";
import config from "./config/config.js";
import urlRouter from "./routes/url.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();


// System Middlewares
app.use(express.json());

// CORS
app.use(cors({
  origin: config.FRONTEND_URL,
  credentials: true  // allows browser requests to include credentials such as cookies
}))


// Middleware
app.use("/api/urls", urlRouter);

// Error middleware--> should be at the last
app.use(errorMiddleware.error);

// Defaut route
app.get("/", (req, res) =>{
  res.status(200).send("Welcome to Url Shortener");
})


export default app;