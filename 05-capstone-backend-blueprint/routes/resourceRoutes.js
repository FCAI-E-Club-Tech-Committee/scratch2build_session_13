import { Router } from "express";
import {
  getAllEvents,
  getEventById,
  createEvent,
} from "../controllers/eventController.js";

const router = Router();

// Mounted at /api/events in server.js
router.get("/", getAllEvents);
router.get("/:id", getEventById);
router.post("/", createEvent);

export default router;
