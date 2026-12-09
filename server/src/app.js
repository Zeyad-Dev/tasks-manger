const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const { connectDB } = require("./config/db");
const taskRoutes = require("./routes/task.routes");
const noteRoutes = require("./routes/note.routes");
const listRoutes = require("./routes/list.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// The front end runs on its own origin (and from file:// while developing), so
// this demo API accepts any origin. Narrow it with CLIENT_ORIGIN if it grows a
// login.
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "*" }));
app.use(express.json());

// Make sure there is a database connection before any route runs. connectDB
// caches the connection, so after the first request this is a cheap check.
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database connection failed:", error.message);
    res.status(503).json({ error: "Database unavailable" });
  }
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use("/api/tasks", taskRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/lists", listRoutes);

// Unknown route
app.use((req, res) => {
  res.status(404).json({ error: `Not found: ${req.method} ${req.originalUrl}` });
});

app.use(errorHandler);

module.exports = app;
