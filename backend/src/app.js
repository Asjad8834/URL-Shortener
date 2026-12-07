import express from "express";
import cors from "cors";
import config from "./config/config.js";
import urlRouter from "./routes/url.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();


// System Middlewares
app.use(express.json());

// CORS
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
}));


// Middleware
app.use("/api/urls", urlRouter);

// Error middleware--> should be at the last
app.use(errorMiddleware.error);

// Defaut route
app.get("/", (req, res) =>{
  res.status(200).send("Welcome to Url Shortener");
})


export default app;