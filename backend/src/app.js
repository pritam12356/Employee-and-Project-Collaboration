const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

const routes = require("./routes");

// Enable CORS for React Frontend
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Parse JSON Request Body
app.use(express.json());
app.use(cookieParser());

// API Routes
app.use("/api/v1", routes);

module.exports = app;