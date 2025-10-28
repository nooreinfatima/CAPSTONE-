import express from "express";
import {
  registerUser,
  loginUser,
  verifyEmail,
  verifyPhone,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/verify/email/:token", verifyEmail);
router.get("/verify/phone/:token", verifyPhone);

export default router;
