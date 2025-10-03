// backend/server.js
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cors = require("cors");

// Import routes
const feedbackRoute = require("./routes/feedback");
const medicalRoute = require("./routes/medical");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", feedbackRoute);
app.use("/api", medicalRoute);

// Default route
app.get("/", (req, res) => {
  res.send("Backend is running and ready!");
});

// Connect to MongoDB
const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected locally"))
  .catch(err => console.log(err));

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
