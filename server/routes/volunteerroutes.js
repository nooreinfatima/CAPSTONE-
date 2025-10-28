// import express from "express";
// import Volunteer from "../models/volunteer.js";
// import RequestHelp from "../models/request.js";

// const router = express.Router();

// // Get volunteer profile (mock single volunteer)
// router.get("/profile", async (req, res) => {
//   const volunteer = await Volunteer.findOne() || new Volunteer({ name: "John Doe", contact: "9999999999", city: "Hyderabad", state: "Telangana", availability: "Available" });
//   res.json(volunteer);
// });

// // Update availability
// router.patch("/availability", async (req, res) => {
//   const volunteer = await Volunteer.findOne();
//   volunteer.availability = req.body.availability;
//   await volunteer.save();
//   res.json(volunteer);
// });

// // Get assigned tasks
// router.get("/tasks", async (req, res) => {
//   const volunteer = await Volunteer.findOne();
//   res.json(volunteer.assignedTasks || []);
// });

// // Assign a request as a task
// router.post("/assign/:id", async (req, res) => {
//   const request = await RequestHelp.findById(req.params.id);
//   const volunteer = await Volunteer.findOne();
//   volunteer.assignedTasks.push({ ...request._doc, status: "In Progress" });
//   await volunteer.save();
//   res.json({ message: "Task assigned!" });
// });

// // Mark task as complete
// router.patch("/complete/:id", async (req, res) => {
//   const volunteer = await Volunteer.findOne();
//   const task = volunteer.assignedTasks.find((t) => t._id.toString() === req.params.id);
//   if (task) task.status = "Completed";
//   await volunteer.save();
//   res.json({ message: "Task marked as completed" });
// });

// // Mock notifications
// router.get("/notifications", (req, res) => {
//   res.json([
//     { _id: 1, message: "New request available in your area." },
//     { _id: 2, message: "Your task at Warangal Camp was approved." },
//   ]);
// });

// export default router;
import express from "express";
import {
  getProfile,
  getAssignedTasks,
  getRequests,
  getNotifications,
  acceptTask,
  markComplete,
  toggleAvailability,
} from "../controllers/volunteerController.js";

const router = express.Router();

router.get("/profile", getProfile);
router.get("/tasks", getAssignedTasks);
router.get("/notifications", getNotifications);
router.get("/request", getRequests);
router.post("/assign/:id", acceptTask);
router.patch("/complete/:id", markComplete);
router.patch("/availability", toggleAvailability);

export default router;
