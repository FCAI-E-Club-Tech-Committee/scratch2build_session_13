const express = require("express");

const app = express();
const PORT = 8000;

app.use(express.json());

const upcomingEvents = [
  {
    id: 1,
    title: "Express.js Routing & Middleware Clinic",
    category: "Backend",
    date: "2026-12-15",
  },
  {
    id: 2,
    title: "Capstone REST API Integration Lab",
    category: "Workshop",
    date: "2026-12-18",
  },
];

app.get("/api/events", (req, res) => {
  res.status(200).json({
    status: "success",
    count: upcomingEvents.length,
    events: upcomingEvents,
  });
});

app.get("/api/status", (req, res) => {
  res.status(200).json({
    server: "online",
    cohort: "Scratch2Build",
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(
    `Scratch2Build Session 13 server running at http://localhost:${PORT}`,
  );
});
