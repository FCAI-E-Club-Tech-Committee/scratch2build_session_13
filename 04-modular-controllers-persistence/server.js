import express from "express";
import eventRoutes from "./routes/eventRoutes.js";

const app = express();
const PORT = 8000;

app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Mount modular resource routes
app.use("/api/events", eventRoutes);

// Centralized 500 error-handling middleware (4 parameters)
app.use((err, req, res, next) => {
  console.error("[SERVER ERROR]:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`[Demo 3] Modular Event API running at http://localhost:${PORT}`);
});
