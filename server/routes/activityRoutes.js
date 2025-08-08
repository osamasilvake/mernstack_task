import express from "express";
import {
  getActivities,
  updateActivity,
  deleteActivity,
} from "../controllers/activityController.js";

const router = express.Router();

router.get("/activities", getActivities);
router.put("/activity/:id", updateActivity);
router.delete("/activity/:id", deleteActivity);

export default router;
