const express = require("express");
const dotenv = require("dotenv");

// Load env variables
dotenv.config();

const app = express();
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.json({ message: "Job Board API Running 🚀" });
});

// Auth Routes
const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

// Job Routes
const jobRoutes = require("./routes/jobRoutes");
app.use("/jobs", jobRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
