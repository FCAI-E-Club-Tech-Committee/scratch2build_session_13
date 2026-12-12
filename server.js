/**
 * Session 13 Diagnostic Mini-Task — Express.js JSON Endpoint & Middleware
 *
 * Complete the 3 tasks below:
 *  1. Bind the Express server to PORT (5000) using app.listen(PORT, ...).
 *  2. Fix /api/events so it handles HTTP GET (instead of POST) and returns HTTP 200
 *     with JSON: { status: "success", count: upcomingEvents.length, events: upcomingEvents }.
 *  3. Add a GET /api/status route returning HTTP 200 with JSON:
 *     { server: "online", cohort: "Scratch2Build", timestamp: new Date().toISOString() }.
 */

const express = require("express");

const app = express();
const PORT = 5000;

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

// BUG 2: Registered as POST and returns plain text instead of GET + structured JSON

app.get("/api/events", (req,res) => {
  res.status(200).json({
    status:"success",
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

// TODO 3: Implement GET /api/status returning status 200 and JSON:
// { server: "online", cohort: "Scratch2Build", timestamp: new Date().toISOString() }


// BUG 1: Missing app.listen(PORT, ...) — running `npm start` exits immediately!

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
