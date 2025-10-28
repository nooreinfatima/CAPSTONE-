import Task from "../models/task.js";
import volunteer from "../models/volunteer.js";

// ===============================
// 🟢 Create a new task
// ===============================
export const createTask = async (req, res) => {
  try {
    const {
      requestType,
      quantity,
      state,
      city,
      district,
      street,
      postalCode,
      latitude,
      longitude,
    } = req.body;

    const newTask = new Task({
      requestType,
      quantity,
      state,
      city,
      district,
      street,
      postalCode,
      latitude,
      longitude,
      status: "Pending",
    });

    await newTask.save();

    res.status(201).json({
      success: true,
      message: "✅ Task created successfully",
      task: newTask,
    });
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ===============================
// 🟢 Get all available (unassigned) tasks
// ===============================
export const getAvailableTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: null, status: "Pending" });
    res.status(200).json({ success: true, tasks });
  } catch (error) {
    console.error("Error fetching available tasks:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ===============================
// 🟢 Assign a volunteer to a task
// ===============================
export const assignVolunteerToTask = async (req, res) => {
  try {
    const { taskId, volunteerId } = req.body;

    const task = await Task.findById(taskId);
    const volunteer = await Volunteer.findById(volunteerId);

    if (!task) return res.status(404).json({ success: false, message: "Task not found" });
    if (!volunteer)
      return res.status(404).json({ success: false, message: "Volunteer not found" });

    task.assignedTo = volunteerId;
    task.status = "In Progress";
    await task.save();

    res.status(200).json({
      success: true,
      message: "✅ Volunteer assigned successfully",
      task,
    });
  } catch (error) {
    console.error("Error assigning volunteer:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ===============================
// 🟢 Get all tasks assigned to a volunteer
// ===============================
export const getTasksByVolunteer = async (req, res) => {
  try {
    const { volunteerId } = req.params;
    const tasks = await Task.find({ assignedTo: volunteerId });
    res.status(200).json({ success: true, tasks });
  } catch (error) {
    console.error("Error fetching volunteer tasks:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ===============================
// 🟢 Update task status (Pending / In Progress / Completed)
// ===============================
export const updateTaskStatus = async (req, res) => {
  try {
    const { taskId, status } = req.body;

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    task.status = status;
    await task.save();

    res.status(200).json({
      success: true,
      message: `✅ Task status updated to ${status}`,
      task,
    });
  } catch (error) {
    console.error("Error updating task status:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ===============================
// 🟢 Get all tasks (Admin view)
// ===============================
export const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate("assignedTo", "name email city");
    res.status(200).json({ success: true, tasks });
  } catch (error) {
    console.error("Error fetching all tasks:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
