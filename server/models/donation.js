// import mongoose from "mongoose";

// const donationSchema = new mongoose.Schema(
//   {
//     donorName: { type: String, default: "Anonymous" },
//     donationType: { type: String, required: true },
//     quantity: { type: String, required: true },
//     state: String,
//     city: String,
//     district: String,
//     street: String,
//     postalCode: String,
//     status: {
//       type: String,
//       enum: ["Pending", "Approved", "Delivered"],
//       default: "Pending",
//     },
//   },
//   { timestamps: true }
// );

// const Donation = mongoose.model("Donation", donationSchema);
// export default Donation;

import mongoose from "mongoose";

const donationSchema = new mongoose.Schema(
  {
    donationType: { type: String, required: true },
    quantity: { type: String, required: true },
    state: { type: String, required: true },
    city: { type: String, required: true },
    district: { type: String, required: true },
    street: { type: String, required: true },
    postalCode: { type: String, required: true },
  },
  { timestamps: true }
);

const Donation = mongoose.model("Donation", donationSchema);
export default Donation;
