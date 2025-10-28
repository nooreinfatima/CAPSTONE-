// import mongoose from "mongoose";

// const registerSchema = new mongoose.Schema({
//   fullname: { type: String, required: true },
//   phone: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   psw: { type: String, required: true },
//   location: { type: String },
//   role: {
//     type: String,
//     enum: ["requester", "volunteer", "donor", "dispatcher"],
//     required: true,
//   },
//   needs: { type: String },
//   skills: { type: String },
//   availability: { type: String },
//   maxDistance: { type: String },
//   donationType: { type: String },
//   organization: { type: String },

//   verifyToken: {
//     email: { type: String, required: true },
//     phone: { type: String, required: true },
//   },

//   userVerified: {
//     email: { type: Boolean, default: false },
//     phone: { type: Boolean, default: false },
//   },

//   tasks: [
//     {
//       taskname: { type: String },
//       deadline: { type: String },
//       notificationType: { type: String },
//     },
//   ],
// });

// const registerModel = mongoose.model(
//   "RegisterForm",
//   registerSchema,
//   "user-registration"
// );

// export default registerModel;
import mongoose from "mongoose";

const registerSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  psw: { type: String, required: true },
  location: { type: String },
  role: {
    type: String,
    enum: ["requester", "volunteer", "donor", "dispatcher"],
    required: true,
  },
  needs: { type: String },
  skills: { type: String },
  availability: { type: String },
  maxDistance: { type: String },
  donationType: { type: String },
  organization: { type: String },

  verificationType: { type: String, enum: ["email", "phone"], required: true },

  verifyToken: {
    email: { type: String, required: true },
    phone: { type: String, required: true },
  },

  userVerified: {
    email: { type: Boolean, default: false },
    phone: { type: Boolean, default: false },
  },

  tasks: [
    {
      taskname: { type: String },
      deadline: { type: String },
      notificationType: { type: String },
    },
  ],
});

const registerModel = mongoose.model(
  "RegisterForm",
  registerSchema,
  "user-registration"
);

export default registerModel;
