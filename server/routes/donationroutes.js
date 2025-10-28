// import express from "express";
// import {
//   createDonation,
//   getDonations,
//   updateDonationStatus,
// } from "../controllers/donationcontrollers.js";

// const router = express.Router();

// router.post("/donations", createDonation);        // Create donation
// router.get("/donations", getDonations);           // Get all donations
// router.put("/donations/:id", updateDonationStatus); // Update donation status

// export default router;
// import express from "express";
// import {
//   createDonation,
//   getDonations,
// } from "../controllers/donationcontrollers.js";

// const router = express.Router();

// @route   POST /api/donations
// router.post("/", createDonation);

// @route   GET /api/donations
// router.get("/", getDonations);

// @route   GET /api/donations/:id
//router.get("/:id", getDonationById);

// @route   DELETE /api/donations/:id
// router.delete("/:id", deleteDonation);

// export default router;


//new
import express from "express";
import { createDonation,getDonations} from "../controllers/donationcontrollers.js";

const router = express.Router();
router.post("/", createDonation);
router.get("/", getDonations);

export default router;
