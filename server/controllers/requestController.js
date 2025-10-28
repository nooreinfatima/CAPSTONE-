import Request from "../models/request.js";

// Get all requests
// export const getRequests = async (req, res) => {
//   try {
//     const requests = await Request.find().sort({ createdAt: -1 });
//     res.status(200).json(requests);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// Create a new request
export const createRequest = async (req, res) => {
  try {
    const { requesterName, contact, requestType, quantity, state, city, district, street, postalCode } = req.body;

    const newRequest = new Request({
      requesterName,
      contact,
      requestType,
      quantity,
      address: { state, city, district, street, postalCode },
    });

    const savedRequest = await newRequest.save();
    res.status(201).json(savedRequest);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update request status
// export const updateRequestStatus = async (req, res) => {
//   try {
//     const { status } = req.body;
//     const updatedRequest = await Request.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     if (!updatedRequest) {
//       return res.status(404).json({ message: "Request not found" });
//     }

//     res.status(200).json(updatedRequest);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };

// Delete a request
export const deleteRequest = async (req, res) => {
  try {
    await Request.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Request deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
