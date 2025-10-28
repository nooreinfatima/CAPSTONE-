import Volunteer from "../models/volunteer.js"
import Task from "../models/task.js";
import Notification from "../models/notification.js";

// Get volunteer profile
export const getProfile = async (req, res) => {
  try {
    const volunteer = await Volunteer.findOne(); // Replace with logged-in user later
    res.json(volunteer);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get assigned tasks
export const getAssignedTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedVolunteer: { $ne: null } });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get all requests (tasks not assigned)
export const getRequests = async (req, res) => {
  try {
    const requests = await Task.find({ assignedVolunteer: null });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get notifications
export const getNotifications = async (req, res) => {
  try {
    const volunteer = await Volunteer.findOne(); // Replace with logged-in user later
    const notifications = await Notification.find({ volunteer: volunteer._id });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Accept task
export const acceptTask = async (req, res) => {
  try {
    const { id } = req.params;
    const volunteer = await Volunteer.findOne(); // Replace with logged-in user later
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    task.assignedVolunteer = volunteer._id;
    task.status = "In Progress";
    await task.save();

    await Notification.create({
      volunteer: volunteer._id,
      message: `You accepted the task: ${task.requestType}`,
    });

    res.json({ message: "Task accepted" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Mark task complete
export const markComplete = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    task.status = "Completed";
    await task.save();

    res.json({ message: "Task marked complete" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Toggle availability
export const toggleAvailability = async (req, res) => {
  try {
    const volunteer = await Volunteer.findOne(); // Replace with logged-in user later
    volunteer.availability =
      volunteer.availability === "Available" ? "Busy" : "Available";
    await volunteer.save();
    res.json({ message: `Availability updated to ${volunteer.availability}` });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
