import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    requesterName: { type: String, required: true },
    contact: { type: String, required: true },
    requestType: { type: String, required: true },
    quantity: { type: String },
    state: { type: String },
    city: { type: String },
    district: { type: String },
    street: { type: String },
    postalCode: { type: String },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Request", requestSchema);
