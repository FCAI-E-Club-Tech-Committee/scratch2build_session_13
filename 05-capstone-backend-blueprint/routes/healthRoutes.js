import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "Capstone Backend API",
    timestamp: new Date().toISOString(),
  });
});

export default router;
