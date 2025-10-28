// import Donation from "../models/donation.js";
//  export const createDonation = async (req, res) => {
//   try {
//     const { donationType, quantity, state, city, district, street, postalCode } = req.body;

//     const newDonation = new Donation({
//       donationType,
//       quantity,
//       address: { state, city, district, street, postalCode },
//     });

//     await newDonation.save();
//     res.status(201).json({ message: "Donation created successfully", donation: newDonation });
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };

// // ✅ Get all donations
// export const getDonations = async (req, res) => {
//   try {
//     const donations = await Donation.find().sort({ createdAt: -1 });
//     res.status(200).json(donations);
//   } catch (error) {
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// };
// import Donation from "../models/donation.js";

// // ✅ Create a new donation
// export const createDonation = async (req, res) => {
//   try {
//     const donation = await Donation.create(req.body);
//     res.status(201).json({ success: true, data: donation });
//   } catch (error) {
//     console.error("Error creating donation:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // ✅ Get all donations
// export const getDonations = async (req, res) => {
//   try {
//     const donations = await Donation.find().sort({ createdAt: -1 });
//     res.status(200).json({ success: true, data: donations });
//   } catch (error) {
//     console.error("Error fetching donations:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// // ✅ Update donation status (for admin approval or delivery updates)
// export const updateDonationStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status } = req.body;

//     const donation = await Donation.findByIdAndUpdate(
//       id,
//       { status },
//       { new: true }
//     );

//     if (!donation)
//       return res.status(404).json({ success: false, message: "Donation not found" });

//     res.status(200).json({ success: true, data: donation });
//   } catch (error) {
//     console.error("Error updating donation status:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
// import Donation from "../models/donation.js";

// // ✅ Create new donation and save it to MongoDB
// export const createDonation = async (req, res) => {
//   try {
//     const {
//       donationType,
//       quantity,
//       state,
//       city,
//       district,
//       street,
//       postalCode,
//     } = req.body;

//     // Create and save new donation
//     const newDonation = new Donation({
//       donationType,
//       quantity,
//       state,
//       city,
//       district,
//       street,
//       postalCode,
//     });

//     await newDonation.save();

//     res.status(201).json(newDonation);
//   } catch (error) {
//     console.error("Error saving donation:", error);
//     res.status(500).json({ message: "Failed to save donation", error: error.message });
//   }
// };

// // ✅ Get all donations (for history table)
// export const getDonations = async (req, res) => {
//   try {
//     const donations = await Donation.find();
//     res.status(200).json(donations);
//   } catch (error) {
//     console.error("Error fetching donations:", error);
//     res.status(500).json({ message: "Failed to fetch donations", error: error.message });
//   }
// };


//donor new one

// import Donation from "../models/donation.js";

// // Create Donation
// export const createDonation = async (req, res) => {
//   try {
//     const newDonation = new Donation(req.body);
//     await newDonation.save();
//     res.status(201).json(newDonation);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error creating donation" });
//   }
// };

// // Get All Donations
// export const getDonations = async (req, res) => {
//   try {
//     const donations = await Donation.find().sort({ createdAt: -1 });
//     res.status(200).json(donations);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Error fetching donations" });
//   }
// };

// import Donation from "../models/donation.js";
// import RequestHelp from "../models/request.js";

// // ✅ Create a new donation and update matching request status
// export const createDonation = async (req, res) => {
//   try {
//     const {
//       donationType,
//       quantity,
//       state,
//       city,
//       district,
//       street,
//       postalCode,
//     } = req.body;

//     // 1️⃣ Create and save the new donation
//     const newDonation = new Donation({
//       donationType,
//       quantity,
//       state,
//       city,
//       district,
//       street,
//       postalCode,
//     });
//     await newDonation.save();

//     // 2️⃣ Find a matching request and update its status to "Approved"
//     const matchedRequest = await RequestHelp.findOneAndUpdate(
//       {
//         requestType: donationType, // Match by type
//         city: city,               // Match by city
//         status: "Pending",        // Only pending requests
//       },
//       { status: "Approved" },
//       { new: true }               // Return the updated document
//     );

//     console.log("Matched Request:", matchedRequest);

//     // 3️⃣ Respond with success message and details
//     res.status(201).json({
//       success: true,
//       message: matchedRequest
//         ? `Donation saved & request "${matchedRequest.requestType}" approved`
//         : "Donation saved but no matching request found",
//       donation: newDonation,
//       updatedRequest: matchedRequest,
//     });
//   } catch (error) {
//     console.error("Error saving donation:", error);
//     res.status(500).json({
//       success: false,
//       message: "Failed to save donation",
//       error: error.message,
//     });
//   }
// };

import Donation from "../models/donation.js";
import RequestHelp from "../models/request.js";

// Create a new donation and update matching request status
export const createDonation = async (req, res) => {
  try {
    const {
      donationType,
      quantity,
      state,
      city,
      district,
      street,
      postalCode,
    } = req.body;

    const newDonation = new Donation({
      donationType,
      quantity,
      state,
      city,
      district,
      street,
      postalCode,
    });
    await newDonation.save();

    const matchedRequest = await RequestHelp.findOneAndUpdate(
      {
        requestType: donationType,
        city: city,
        status: "Pending",
      },
      { status: "Approved" },
      { new: true }
    );

    res.status(201).json({
      success: true,
      message: matchedRequest
        ? `Donation saved & request "${matchedRequest.requestType}" approved`
        : "Donation saved but no matching request found",
      donation: newDonation,
      updatedRequest: matchedRequest,
    });
  } catch (error) {
    console.error("Error saving donation:", error);
    res.status(500).json({
      success: false,
      message: "Failed to save donation",
      error: error.message,
    });
  }
};

// ✅ Get all donations
export const getDonations = async (req, res) => {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    res.status(200).json(donations);
  } catch (error) {
    console.error("Error fetching donations:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
