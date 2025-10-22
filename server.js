const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/todoDB";

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Routes
const taskRoutes = require("./tasks");   // make sure filename is "routes.js"
app.use("/api/tasks", taskRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("🚀 Backend + MongoDB Running!");
});

// Server listen
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
