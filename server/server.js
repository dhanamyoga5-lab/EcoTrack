
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const reportRoutes = require("./routes/reportRoutes");

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// CORS configuration
const allowedOrigin =
  process.env.CLIENT_URL || "http://localhost:5173";

app.use(
  cors({
    origin: allowedOrigin,
  })
);

// Middleware
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  res.status(200).send("EcoTrack Smart Waste Management API is running!");
});

// User routes
app.use("/api/users", userRoutes);

// Report routes
app.use("/api/reports", reportRoutes);

// Start server after successful MongoDB connection
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`EcoTrack server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

// Start application
startServer();
