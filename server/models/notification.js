import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  message: { type: String, required: true },
  volunteer: { type: mongoose.Schema.Types.ObjectId, ref: "Volunteer" },
  read: { type: Boolean, default: false },
});

const Notification = mongoose.model("Notification", notificationSchema);
export default Notification;
