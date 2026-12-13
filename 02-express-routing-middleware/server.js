import express from "express";

const app = express();
const PORT = 8000;

// 1. Custom Request-Logger Middleware: runs on EVERY incoming request
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next(); // Without next(), the request hangs forever!
});

// 2. Built-in Body Parser Middleware: populates req.body from JSON payloads
// (Comment this line out live to show req.body becoming undefined!)
app.use(express.json());

// In-memory sample data
const workshops = [
  { id: 1, title: "Node.js & Express Architecture", seats: 40 },
  { id: 2, title: "RESTful API Design", seats: 35 },
];

// GET all workshops
app.get("/api/workshops", (req, res) => {
  res.status(200).json({ count: workshops.length, data: workshops });
});

// GET single workshop by route parameter (:id)
app.get("/api/workshops/:id", (req, res) => {
  const workshopId = Number(req.params.id);
  const found = workshops.find((item) => item.id === workshopId);

  if (!found) {
    return res.status(404).json({ error: `Workshop #${workshopId} not found` });
  }

  res.status(200).json(found);
});

// POST new workshop (requires express.json() middleware)
app.post("/api/workshops", (req, res) => {
  const { title, seats } = req.body || {};

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Field 'title' is required" });
  }

  const newWorkshop = {
    id: workshops.length + 1,
    title: title.trim(),
    seats: Number(seats) || 30,
  };

  workshops.push(newWorkshop);
  res.status(201).json(newWorkshop);
});

app.listen(PORT, () => {
  console.log(`[Demo 2] Express server listening at http://localhost:${PORT}`);
});
