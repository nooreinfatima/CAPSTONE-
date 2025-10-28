import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  requestType: { type: String, required: true },
  quantity: { type: Number, default: 1 },
  city: { type: String },
  state: { type: String },
  latitude: { type: Number },
  longitude: { type: Number },
  status: { type: String, enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
  assignedVolunteer: { type: mongoose.Schema.Types.ObjectId, ref: "Volunteer" },
});

const Task = mongoose.model("Task", taskSchema);
export default Task;
