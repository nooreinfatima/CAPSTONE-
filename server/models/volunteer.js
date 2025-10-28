import mongoose from "mongoose";

const volunteerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact: { type: String },
  city: { type: String },
  state: { type: String },
  availability: { type: String, default: "Available" },
});

const Volunteer = mongoose.model("Volunteer", volunteerSchema);
export default Volunteer;
