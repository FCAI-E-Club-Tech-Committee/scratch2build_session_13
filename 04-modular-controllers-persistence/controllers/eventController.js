import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, "..", "data", "events.json");

async function readEventsFromDisk() {
  const raw = await fs.readFile(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

async function writeEventsToDisk(events) {
  await fs.writeFile(DATA_PATH, JSON.stringify(events, null, 2), "utf-8");
}

export async function getAllEvents(req, res, next) {
  try {
    const events = await readEventsFromDisk();
    res.status(200).json({ count: events.length, events });
  } catch (error) {
    next(error);
  }
}

export async function getEventById(req, res, next) {
  try {
    const events = await readEventsFromDisk();
    const event = events.find((e) => e.id === req.params.id);

    if (!event) {
      return res
        .status(404)
        .json({ error: `Event '${req.params.id}' not found` });
    }

    res.status(200).json(event);
  } catch (error) {
    next(error);
  }
}

export async function createEvent(req, res, next) {
  try {
    const { title, category, date } = req.body || {};

    if (!title || !category || !date) {
      return res.status(400).json({
        error:
          "Validation failed: 'title', 'category', and 'date' are required",
      });
    }

    const events = await readEventsFromDisk();
    const newEvent = {
      id: `evt_${Date.now()}`,
      title: title.trim(),
      category: category.trim(),
      date: date.trim(),
    };

    events.push(newEvent);
    await writeEventsToDisk(events);

    res.status(201).json(newEvent);
  } catch (error) {
    next(error);
  }
}
