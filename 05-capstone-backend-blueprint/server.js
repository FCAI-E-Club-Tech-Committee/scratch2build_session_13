import express from "express";
import resourceRoutes from "./routes/resourceRoutes.js";

const app = express();
const PORT = 8000;

app.use(express.json());

// Request logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Mount modular resource routes
app.use("/api/events", resourceRoutes);

// Centralized 500 error-handling middleware
app.use((err, req, res, next) => {
  console.error("[SERVER ERROR]:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`[Demo 3] Modular Event API running at http://localhost:${PORT}`);
});
