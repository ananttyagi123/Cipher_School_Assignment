const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const assignmentRoutes = require("./src/routes/assignment.routes");
const hintRoutes = require("./src/routes/hint.routes");
const queryRoutes = require("./src/routes/query.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "API is working", timestamp: new Date().toISOString() });
});

mongoose
  .connect("mongodb://127.0.0.1:27017/sql_assignments")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Log all incoming requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.use("/api", assignmentRoutes);
app.use("/api", hintRoutes);
app.use("/api", queryRoutes);

// Log registered routes
console.log("Registered routes:");
console.log("  GET /api/assignments");
console.log("  GET /api/assignments/:id");
console.log("  POST /api/assignments");
console.log("  GET /api/hints/:assignmentId");
console.log("  POST /api/queries/execute");

// 404 handler - must be after all routes
app.use("/api/*", (req, res) => {
  console.log("404 - Route not found:", req.method, req.path);
  res.status(404).json({ 
    message: "API route not found", 
    path: req.path,
    method: req.method,
    availableRoutes: [
      "GET /api/assignments",
      "GET /api/assignments/:id",
      "POST /api/assignments",
      "GET /api/hints/:assignmentId",
      "POST /api/queries/execute"
    ]
  });
});

// Catch-all 404 handler for non-API routes
app.use((req, res) => {
  if (req.path.startsWith("/api")) {
    res.status(404).json({ message: "API route not found", path: req.path });
  } else {
    res.status(404).json({ message: "Route not found", path: req.path });
  }
});

// Error handler middleware
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(err.status || 500).json({ 
    message: err.message || "Internal server error",
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
  console.log("API available at http://localhost:5000/api");
});
