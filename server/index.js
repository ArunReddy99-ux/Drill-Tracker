// Basic Express server setup for Interview Drills backend
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const passport = require("passport");
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Auth API
const authRouter = require("./routes/auth");
app.use("/api/auth", authRouter);

// Drills CRUD API
const drillsRouter = require("./routes/drills");
app.use("/api/drills", drillsRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
