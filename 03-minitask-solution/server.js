import express from "express";

const app = express();
const PORT = 8000;

app.use(express.json());

// Fixed Bug 1: Changed POST to GET and returned structured JSON with 200 OK
app.get("/api/hello", (req, res) => {
  res.status(200).json({
    message: "Hello from Scratch2Build Express Server!",
    cohort: "FCAI E-Club 2026",
  });
});

// Fixed Bug 2: Implemented /api/status health endpoint
app.get("/api/status", (req, res) => {
  res.status(200).json({
    status: "operational",
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Fixed Bug 3: Added app.listen() so the server actually binds to PORT
app.listen(PORT, () => {
  console.log(`[Mini-Task Solved] Server running on http://localhost:${PORT}`);
});
