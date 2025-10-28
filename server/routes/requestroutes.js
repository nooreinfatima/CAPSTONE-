import express from "express";
//import { getRequests,createRequest,updateRequestStatus,deleteRequest } from "../controllers/requestController";
import {  createRequest, deleteRequest } 
  from "../controllers/requestController.js";
import Request from "../models/request.js"
const router = express.Router();

// 📌 GET all requests
router.get("/", async (req, res) => {
  try {
    const requests = await Request.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Error fetching requests", error });
  }
});

// 📌 POST a new help request
router.post("/", async (req, res) => {
  try {
    const newRequest = new Request(req.body);
    await newRequest.save();
    res
      .status(201)
      .json({ message: "Request created successfully", newRequest });
  } catch (error) {
    res.status(400).json({ message: "Error creating request", error });
  }
});

// 📌 PUT (Update request status)
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const updatedRequest = await Request.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updatedRequest);
  } catch (error) {
    res.status(400).json({ message: "Error updating request status", error });
  }
});

export default router;
