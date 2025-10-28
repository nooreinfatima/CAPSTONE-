import express from "express";
import {
  createTask,
  getAvailableTasks,
  assignVolunteerToTask,
  getTasksByVolunteer,
  updateTaskStatus,
  getAllTasks,
} from "../controllers/taskController.js";

const router = express.Router();

// Create task (admin or system)
router.post("/create", createTask);

// Get all available tasks (for volunteers)
router.get("/available", getAvailableTasks);

// Assign volunteer to task
router.post("/assign", assignVolunteerToTask);

// Get tasks for specific volunteer
router.get("/volunteer/:volunteerId", getTasksByVolunteer);

// Update task status (Pending/In Progress/Completed)
router.patch("/updateStatus", updateTaskStatus);

// Get all tasks (admin use)
router.get("/all", getAllTasks);

export default router;

