import React, { useState, useEffect } from "react";
import axios from "axios";
//import "../styles/RequestHelp.css"

const RequestHelp = () => {
  const [formData, setFormData] = useState({
    requesterName: "",
    contact: "",
    requestType: "",
    quantity: "",
    state: "",
    city: "",
    district: "",
    street: "",
    postalCode: "",
  });

  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/request");
      setRequests(res.data);
    } catch (err) {
      console.error("Error fetching requests:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.requesterName || !formData.contact || !formData.requestType) {
      setMessage("❌ Please fill all required fields.");
      setMessageType("error");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/request", formData);
      setMessage("✅ Request submitted successfully!");
      setMessageType("success");

      setFormData({
        requesterName: "",
        contact: "",
        requestType: "",
        quantity: "",
        state: "",
        city: "",
        district: "",
        street: "",
        postalCode: "",
      });

      fetchRequests();
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to submit request.");
      setMessageType("error");
    }
  };

  const closeMessage = () => {
    setMessage(null);
    setMessageType("");
  };

  return (
    <div className="container mt-5">
      <div className="card p-4">
        <h2 className="text-center mb-4">Request Help</h2>

        {/* Success/Error Message */}
        {message && (
          <div
            className={`alert ${
              messageType === "success" ? "alert-success" : "alert-danger"
            } alert-dismissible fade show`}
            role="alert"
          >
            {message}
            <button
              type="button"
              className="btn-close"
              onClick={closeMessage}
            ></button>
          </div>
        )}

        {/* Request Form */}
        <form onSubmit={handleSubmit} className="mb-4">
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              name="requesterName"
              className="form-control"
              value={formData.requesterName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Contact</label>
            <input
              type="text"
              name="contact"
              className="form-control"
              value={formData.contact}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Type of Help</label>
            <input
              type="text"
              name="requestType"
              className="form-control"
              value={formData.requestType}
              onChange={handleChange}
              placeholder="Food, Water, Medical Aid..."
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Quantity / Details</label>
            <input
              type="text"
              name="quantity"
              className="form-control"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="e.g., 20 packets, 5 kits"
            />
          </div>

          {/* Address Fields */}
          <div className="row">
            <div className=" mb-3">
              <label className="form-label">State</label>
              <input
                type="text"
                name="state"
                className="form-control"
                value={formData.state}
                onChange={handleChange}
                placeholder="e.g., Telangana"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">City</label>
              <input
                type="text"
                name="city"
                className="form-control"
                value={formData.city}
                onChange={handleChange}
                placeholder="e.g., Hyderabad"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">District</label>
              <input
                type="text"
                name="district"
                className="form-control"
                value={formData.district}
                onChange={handleChange}
                placeholder="e.g., Hyderabad"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Street</label>
              <input
                type="text"
                name="street"
                className="form-control"
                value={formData.street}
                onChange={handleChange}
                placeholder="e.g., Charminar"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Postal Code</label>
              <input
                type="text"
                name="postalCode"
                className="form-control"
                value={formData.postalCode}
                onChange={handleChange}
                placeholder="e.g., 500002"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Submit Request
          </button>
        </form>

        {/* Request List */}
        <h4 className="mb-3">Your Requests</h4>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Type</th>
              <th>Quantity</th>
              <th>Address</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((r) => (
              <tr key={r._id}>
                <td>{r.requestType}</td>
                <td>{r.quantity}</td>
                <td>
                  {r.street}, {r.district}, {r.city}, {r.state} - {r.postalCode}
                </td>
                <td>
                  <span
                    className={`badge ${
                      r.status === "Pending"
                        ? "bg-warning"
                        : r.status === "In Progress"
                        ? "bg-primary"
                        : "bg-success"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RequestHelp;
