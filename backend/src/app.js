const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

const routes = require("./routes");

// Trust Render's reverse proxy so secure cookies work properly over HTTPS
app.set("trust proxy", 1);

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

// Enable CORS for React Frontend
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/+$/, "");
      if (allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// Parse JSON Request Body
app.use(express.json());
app.use(cookieParser());

// Root & Health Check Endpoints for Render
app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "EPMS Backend API is running",
  });
});

app.get("/health", (req, res) => {
  return res.status(200).json({ status: "ok" });
});

// API Routes
app.use("/api/v1", routes);

module.exports = app;