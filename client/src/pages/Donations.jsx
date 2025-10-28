// // // import { useEffect, useState } from "react";
// // // import axios from "axios";
// // // import "../styles/Donations.css"
// // // const Donor = () => {
// // //   const [formData, setFormData] = useState({
// // //     donationType: "",
// // //     quantity: "",
// // //     state: "",
// // //     city: "",
// // //     district: "",
// // //     street: "",
// // //     postalCode: "",
// // //   });

// // //   const [donations, setDonations] = useState([]);

// // //   useEffect(() => {
// // //     fetchDonations();
// // //   }, []);

// // //   const fetchDonations = async () => {
// // //     try {
// // //       const res = await axios.get("http://localhost:5000/api/donations");
// // //       setDonations(res.data);
// // //     } catch (error) {
// // //       console.error("Error fetching donations", error);
// // //     }
// // //   };

// // //   const handleChange = (e) => {
// // //     setFormData({ ...formData, [e.target.name]: e.target.value });
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       await axios.post("http://localhost:5000/api/donations", formData);
// // //       alert("✅ Donation submitted successfully!");
// // //       setFormData({
// // //         donationType: "",
// // //         quantity: "",
// // //         state: "",
// // //         city: "",
// // //         district: "",
// // //         street: "",
// // //         postalCode: "",
// // //       });
// // //       fetchDonations();
// // //     } catch (error) {
// // //       console.error("Error submitting donation", error);
// // //       alert("❌ Failed to submit donation");
// // //     }
// // //   };

// // //   return (
// // //     <div className="container mt-5">
// // //       <div className="card p-4">
// // //         <h2 className="text-center mb-4">Donate Resources</h2>

// // //         {/* Donation Form */}
// // //         <form onSubmit={handleSubmit} className="mb-4">
// // //           <div className="mb-3">
// // //             <label className="form-label">Donation Type</label>
// // //             <input
// // //               type="text"
// // //               name="donationType"
// // //               className="form-control"
// // //               value={formData.donationType}
// // //               onChange={handleChange}
// // //               placeholder="e.g. Food, Clothes, Medical Kits"
// // //               required
// // //             />
// // //           </div>

// // //           <div className="mb-3">
// // //             <label className="form-label">Quantity</label>
// // //             <input
// // //               type="text"
// // //               name="quantity"
// // //               className="form-control"
// // //               value={formData.quantity}
// // //               onChange={handleChange}
// // //               placeholder="e.g. 20 packets, 10 boxes"
// // //               required
// // //             />
// // //           </div>

// // //           {/* Address Fields */}
// // //           <div className="row">
// // //             <div className="col-md-6 mb-3">
// // //               <label className="form-label">State</label>
// // //               <input
// // //                 type="text"
// // //                 name="state"
// // //                 className="form-control"
// // //                 value={formData.state}
// // //                 onChange={handleChange}
// // //                 placeholder="e.g. Telangana"
// // //                 required
// // //               />
// // //             </div>

// // //             <div className="col-md-6 mb-3">
// // //               <label className="form-label">City</label>
// // //               <input
// // //                 type="text"
// // //                 name="city"
// // //                 className="form-control"
// // //                 value={formData.city}
// // //                 onChange={handleChange}
// // //                 placeholder="e.g. Hyderabad"
// // //                 required
// // //               />
// // //             </div>

// // //             <div className="col-md-6 mb-3">
// // //               <label className="form-label">District</label>
// // //               <input
// // //                 type="text"
// // //                 name="district"
// // //                 className="form-control"
// // //                 value={formData.district}
// // //                 onChange={handleChange}
// // //                 placeholder="e.g. Hyderabad"
// // //                 required
// // //               />
// // //             </div>

// // //             <div className="col-md-6 mb-3">
// // //               <label className="form-label">Street</label>
// // //               <input
// // //                 type="text"
// // //                 name="street"
// // //                 className="form-control"
// // //                 value={formData.street}
// // //                 onChange={handleChange}
// // //                 placeholder="e.g. Charminar"
// // //                 required
// // //               />
// // //             </div>

// // //             <div className="col-md-6 mb-3">
// // //               <label className="form-label">Postal Code</label>
// // //               <input
// // //                 type="text"
// // //                 name="postalCode"
// // //                 className="form-control"
// // //                 value={formData.postalCode}
// // //                 onChange={handleChange}
// // //                 placeholder="e.g. 500002"
// // //                 required
// // //               />
// // //             </div>
// // //           </div>

// // //           <button type="submit" className="btn btn-primary w-100">
// // //             Submit Donation
// // //           </button>
// // //         </form>

// // //         {/* Donation List */}
// // //         <h4 className="mb-3">Donation History</h4>
// // //         <table className="table table-striped">
// // //           <thead>
// // //             <tr>
// // //               <th>Type</th>
// // //               <th>Quantity</th>
// // //               <th>Address</th>
// // //               <th>Status</th>
// // //             </tr>
// // //           </thead>
// // //           <tbody>
// // //             {donations.map((donation, index) => (
// // //               <tr key={index}>
// // //                 <td>{donation.donationType}</td>
// // //                 <td>{donation.quantity}</td>
// // //                 <td>
// // //                   {donation.street}, {donation.district}, {donation.city},{" "}
// // //                   {donation.state} - {donation.postalCode}
// // //                 </td>
// // //                 <td>
// // //                   <span className="badge bg-success">{donation.status}</span>
// // //                 </td>
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Donor;
// // import { useEffect, useState } from "react";
// // import axios from "axios";
// // import "../styles/Donations.css";

// // const Donor = () => {
// //   const [formData, setFormData] = useState({
// //     donationType: "",
// //     quantity: "",
// //     state: "",
// //     city: "",
// //     district: "",
// //     street: "",
// //     postalCode: "",
// //   });

// //   const [donations, setDonations] = useState([]);
// //   const [message, setMessage] = useState(null); // ✅ message state for feedback
// //   const [messageType, setMessageType] = useState(""); // "success" or "error"

// //   useEffect(() => {
// //     fetchDonations();
// //   }, []);

// //   const fetchDonations = async () => {
// //     try {
// //       const res = await axios.get("http://localhost:5000/api/donations");
// //       setDonations(res.data);
// //     } catch (error) {
// //       console.error("Error fetching donations", error);
// //     }
// //   };

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       await axios.post("http://localhost:5000/api/donations", formData);

// //       setMessage("✅ Donation submitted successfully!");
// //       setMessageType("success");

// //       setFormData({
// //         donationType: "",
// //         quantity: "",
// //         state: "",
// //         city: "",
// //         district: "",
// //         street: "",
// //         postalCode: "",
// //       });

// //       fetchDonations();
// //     } catch (error) {
// //       console.error("Error submitting donation", error);
// //       setMessage("❌ Failed to submit donation. Try again.");
// //       setMessageType("error");
// //     }
// //   };

// //   return (
// //     <div className="container mt-5">
// //       <div className="card p-4">
// //         <h2 className="text-center mb-4">Donate Resources</h2>

// //         {/* ✅ Inline Message */}
// //         {message && (
// //           <div
// //             className={`alert ${
// //               messageType === "success" ? "alert-success" : "alert-danger"
// //             }`}
// //           >
// //             {message}
// //           </div>
// //         )}

// //         {/* Donation Form */}
// //         <form onSubmit={handleSubmit} className="mb-4">
// //           <div className="mb-3">
// //             <label className="form-label">Donation Type</label>
// //             <input
// //               type="text"
// //               name="donationType"
// //               className="form-control"
// //               value={formData.donationType}
// //               onChange={handleChange}
// //               placeholder="e.g. Food, Clothes, Medical Kits"
// //               required
// //             />
// //           </div>

// //           <div className="mb-3">
// //             <label className="form-label">Quantity</label>
// //             <input
// //               type="text"
// //               name="quantity"
// //               className="form-control"
// //               value={formData.quantity}
// //               onChange={handleChange}
// //               placeholder="e.g. 20 packets, 10 boxes"
// //               required
// //             />
// //           </div>

// //           {/* Address Fields */}
// //           <div className="row">
// //             <div className="col-md-6 mb-3">
// //               <label className="form-label">State</label>
// //               <input
// //                 type="text"
// //                 name="state"
// //                 className="form-control"
// //                 value={formData.state}
// //                 onChange={handleChange}
// //                 placeholder="e.g. Telangana"
// //                 required
// //               />
// //             </div>

// //             <div className="col-md-6 mb-3">
// //               <label className="form-label">City</label>
// //               <input
// //                 type="text"
// //                 name="city"
// //                 className="form-control"
// //                 value={formData.city}
// //                 onChange={handleChange}
// //                 placeholder="e.g. Hyderabad"
// //                 required
// //               />
// //             </div>

// //             <div className="col-md-6 mb-3">
// //               <label className="form-label">District</label>
// //               <input
// //                 type="text"
// //                 name="district"
// //                 className="form-control"
// //                 value={formData.district}
// //                 onChange={handleChange}
// //                 placeholder="e.g. Hyderabad"
// //                 required
// //               />
// //             </div>

// //             <div className="col-md-6 mb-3">
// //               <label className="form-label">Street</label>
// //               <input
// //                 type="text"
// //                 name="street"
// //                 className="form-control"
// //                 value={formData.street}
// //                 onChange={handleChange}
// //                 placeholder="e.g. Charminar"
// //                 required
// //               />
// //             </div>

// //             <div className="col-md-6 mb-3">
// //               <label className="form-label">Postal Code</label>
// //               <input
// //                 type="text"
// //                 name="postalCode"
// //                 className="form-control"
// //                 value={formData.postalCode}
// //                 onChange={handleChange}
// //                 placeholder="e.g. 500002"
// //                 required
// //               />
// //             </div>
// //           </div>

// //           <button type="submit" className="btn btn-primary w-100">
// //             Submit Donation
// //           </button>
// //         </form>

// //         {/* Donation List */}
// //         <h4 className="mb-3">Donation History</h4>
// //         <table className="table table-striped">
// //           <thead>
// //             <tr>
// //               <th>Type</th>
// //               <th>Quantity</th>
// //               <th>Address</th>
// //               <th>Status</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {donations.map((donation, index) => (
// //               <tr key={index}>
// //                 <td>{donation.donationType}</td>
// //                 <td>{donation.quantity}</td>
// //                 <td>
// //                   {donation.street}, {donation.district}, {donation.city},{" "}
// //                   {donation.state} - {donation.postalCode}
// //                 </td>
// //                 <td>
// //                   <span className="badge bg-success">{donation.status}</span>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Donor;

// import { useEffect, useState } from "react";
// import "../styles/Donations.css";
// import axios from "axios";

// const Donor = () => {
//   const [formData, setFormData] = useState({
//     donationType: "",
//     quantity: "",
//     state: "",
//     city: "",
//     district: "",
//     street: "",
//     postalCode: "",
//   });

//   const [donations, setDonations] = useState([]);
//   const [message, setMessage] = useState(null); // ✅ message state
//   const [messageType, setMessageType] = useState(""); // success or error

//   useEffect(() => {
//     fetchDonations();
//   }, []);

//   const fetchDonations = () => {

//     const storedDonations = JSON.parse(localStorage.getItem("donations")) || [];
//     setDonations(storedDonations);
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.donationType || !formData.quantity) {
//       setMessage("❌ Please fill all required fields.");
//       setMessageType("error");
//       return;
//     }
//    try {

//    } catch (error) {

//    }
//     const newDonation = { ...formData, status: "Pending" };

//     // Save in localStorage
//     const updatedDonations = [...donations, newDonation];
//     localStorage.setItem("donations", JSON.stringify(updatedDonations));
//     setDonations(updatedDonations);

//     // Reset form
//     setFormData({
//       donationType: "",
//       quantity: "",
//       state: "",
//       city: "",
//       district: "",
//       street: "",
//       postalCode: "",
//     });

//     setMessage("✅ Donation submitted successfully!");
//     setMessageType("success");
//   };

//   const closeMessage = () => {
//     setMessage(null);
//     setMessageType("");
//   };

//   return (
//     <div className="container mt-5">
//       <div className="card p-4">
//         <h2 className="text-center mb-4">Donate Resources</h2>

//         {/* ✅ Success/Error Message */}
//         {message && (
//           <div
//             className={`alert ${messageType === "success" ? "alert-success" : "alert-danger"} alert-dismissible fade show`}
//             role="alert"
//           >
//             {message}
//             <button
//               type="button"
//               className="btn-close"
//               onClick={closeMessage}
//             ></button>
//           </div>
//         )}

//         {/* Donation Form */}
//         <form onSubmit={handleSubmit} className="mb-4">
//           <div className="mb-3">
//             <label className="form-label">Donation Type</label>
//             <input
//               type="text"
//               name="donationType"
//               className="form-control"
//               value={formData.donationType}
//               onChange={handleChange}
//               placeholder="e.g. Food, Clothes, Medical Kits"
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Quantity</label>
//             <input
//               type="text"
//               name="quantity"
//               className="form-control"
//               value={formData.quantity}
//               onChange={handleChange}
//               placeholder="e.g. 20 packets, 10 boxes"
//               required
//             />
//           </div>

//           {/* Address Fields */}
//           <div className="row">
//             <div className="col-md-6 mb-3">
//               <label className="form-label">State</label>
//               <input
//                 type="text"
//                 name="state"
//                 className="form-control"
//                 value={formData.state}
//                 onChange={handleChange}
//                 placeholder="e.g. Telangana"
//                 required
//               />
//             </div>

//             <div className="col-md-6 mb-3">
//               <label className="form-label">City</label>
//               <input
//                 type="text"
//                 name="city"
//                 className="form-control"
//                 value={formData.city}
//                 onChange={handleChange}
//                 placeholder="e.g. Hyderabad"
//                 required
//               />
//             </div>

//             <div className="col-md-6 mb-3">
//               <label className="form-label">District</label>
//               <input
//                 type="text"
//                 name="district"
//                 className="form-control"
//                 value={formData.district}
//                 onChange={handleChange}
//                 placeholder="e.g. Hyderabad"
//                 required
//               />
//             </div>

//             <div className="col-md-6 mb-3">
//               <label className="form-label">Street</label>
//               <input
//                 type="text"
//                 name="street"
//                 className="form-control"
//                 value={formData.street}
//                 onChange={handleChange}
//                 placeholder="e.g. Charminar"
//                 required
//               />
//             </div>

//             <div className="col-md-6 mb-3">
//               <label className="form-label">Postal Code</label>
//               <input
//                 type="text"
//                 name="postalCode"
//                 className="form-control"
//                 value={formData.postalCode}
//                 onChange={handleChange}
//                 placeholder="e.g. 500002"
//                 required
//               />
//             </div>
//           </div>

//           <button type="submit" className="btn btn-primary w-100">
//             Submit Donation
//           </button>
//         </form>

//         {/* Donation List */}
//         <h4 className="mb-3">Donation History</h4>
//         <table className="table table-striped">
//           <thead>
//             <tr>
//               <th>Type</th>
//               <th>Quantity</th>
//               <th>Address</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {donations.map((donation, index) => (
//               <tr key={index}>
//                 <td>{donation.donationType}</td>
//                 <td>{donation.quantity}</td>
//                 <td>
//                   {donation.street}, {donation.district}, {donation.city},{" "}
//                   {donation.state} - {donation.postalCode}
//                 </td>
//                 <td>
//                   <span className="badge bg-success">{donation.status}</span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Donor;

// import { useEffect, useState } from "react";
// import axios from "axios";
// import "../styles/Donations.css";

// const Donor = () => {
//   const [formData, setFormData] = useState({
//     donationType: "",
//     quantity: "",
//     state: "",
//     city: "",
//     district: "",
//     street: "",
//     postalCode: "",
//   });

//   const [donations, setDonations] = useState([]);
//   const [message, setMessage] = useState(null);
//   const [messageType, setMessageType] = useState("");

//   // ✅ Fetch existing donations from DB
//   useEffect(() => {
//     const fetchDonations = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/donation");
//         setDonations(res.data);
//       } catch (error) {
//         console.error("Error fetching donations:", error);
//       }
//     };
//     fetchDonations();
//   }, []);

//   // ✅ Handle form change
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // ✅ Handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.donationType || !formData.quantity) {
//       setMessage("❌ Please fill all required fields.");
//       setMessageType("error");
//       return;
//     }

//     try {
//       const response = await axios.post(
//         "http://localhost:5000/api/donation",
//         formData
//       );
//       setDonations([...donations, response.data]);
//       setMessage("✅ Donation submitted successfully!");
//       setMessageType("success");

//       setFormData({
//         donationType: "",
//         quantity: "",
//         state: "",
//         city: "",
//         district: "",
//         street: "",
//         postalCode: "",
//       });
//     } catch (error) {
//       console.error("Error submitting donation:", error);
//       setMessage("❌ Failed to submit donation. Please try again.");
//       setMessageType("error");
//     }
//   };

//   const closeMessage = () => {
//     setMessage(null);
//     setMessageType("");
//   };

//   return (
//     <div className="container mt-5">
//       <div className="card p-4">
//         <h2 className="text-center mb-4">Donate Resources</h2>

//         {message && (
//           <div
//             className={`alert ${
//               messageType === "success" ? "alert-success" : "alert-danger"
//             } alert-dismissible fade show`}
//             role="alert"
//           >
//             {message}
//             <button
//               type="button"
//               className="btn-close"
//               onClick={closeMessage}
//             ></button>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="mb-4">
//           <div className="mb-3">
//             <label className="form-label">Donation Type</label>
//             <input
//               type="text"
//               name="donationType"
//               className="form-control"
//               value={formData.donationType}
//               onChange={handleChange}
//               placeholder="e.g. Food, Clothes, Medical Kits"
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Quantity</label>
//             <input
//               type="text"
//               name="quantity"
//               className="form-control"
//               value={formData.quantity}
//               onChange={handleChange}
//               placeholder="e.g. 20 packets, 10 boxes"
//               required
//             />
//           </div>

//           <div className="row">
//             <div className="col-md-6 mb-3">
//               <label className="form-label">State</label>
//               <input
//                 type="text"
//                 name="state"
//                 className="form-control"
//                 value={formData.state}
//                 onChange={handleChange}
//                 placeholder="e.g. Telangana"
//                 required
//               />
//             </div>
//             <div className="col-md-6 mb-3">
//               <label className="form-label">City</label>
//               <input
//                 type="text"
//                 name="city"
//                 className="form-control"
//                 value={formData.city}
//                 onChange={handleChange}
//                 placeholder="e.g. Hyderabad"
//                 required
//               />
//             </div>
//             <div className="col-md-6 mb-3">
//               <label className="form-label">District</label>
//               <input
//                 type="text"
//                 name="district"
//                 className="form-control"
//                 value={formData.district}
//                 onChange={handleChange}
//                 placeholder="e.g. Hyderabad"
//                 required
//               />
//             </div>
//             <div className="col-md-6 mb-3">
//               <label className="form-label">Street</label>
//               <input
//                 type="text"
//                 name="street"
//                 className="form-control"
//                 value={formData.street}
//                 onChange={handleChange}
//                 placeholder="e.g. Charminar"
//                 required
//               />
//             </div>
//             <div className="col-md-6 mb-3">
//               <label className="form-label">Postal Code</label>
//               <input
//                 type="text"
//                 name="postalCode"
//                 className="form-control"
//                 value={formData.postalCode}
//                 onChange={handleChange}
//                 placeholder="e.g. 500002"
//                 required
//               />
//             </div>
//           </div>

//           <button type="submit" className="btn btn-primary w-100">
//             Submit Donation
//           </button>
//         </form>

//         <h4 className="mb-3">Donation History</h4>
//         <table className="table table-striped">
//           <thead>
//             <tr>
//               <th>Type</th>
//               <th>Quantity</th>
//               <th>Address</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {donations.map((donation, index) => (
//               <tr key={index}>
//                 <td>{donation.donationType}</td>
//                 <td>{donation.quantity}</td>
//                 <td>
//                   {donation.street}, {donation.district}, {donation.city},{" "}
//                   {donation.state} - {donation.postalCode}
//                 </td>
//                 <td>
//                   <span className="badge bg-success">
//                     {donation.status || "Pending"}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Donor;


//donor

import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const DonationPage = () => {
  const [activeTab, setActiveTab] = useState("requests"); // 'requests' or 'donations'
  const [helpRequests, setHelpRequests] = useState([]);
  const [donations, setDonations] = useState([]);
  const [formData, setFormData] = useState({
    donationType: "",
    quantity: "",
    state: "",
    city: "",
    district: "",
    street: "",
    postalCode: "",
  });
  const [message, setMessage] = useState("");

  // Fetch Help Requests
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/request")
      .then((res) => setHelpRequests(res.data))
      .catch((err) => console.error("Error fetching requests:", err));
  }, []);

  // Fetch Donations
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/donation")
      .then((res) => setDonations(res.data))
      .catch((err) => console.error("Error fetching donations:", err));
  }, []);

  // Form change handler
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Submit donation
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/donation", formData);
      setMessage("✅ Donation added successfully!");
      setDonations([...donations, res.data]);
      setFormData({
        donationType: "",
        quantity: "",
        state: "",
        city: "",
        district: "",
        street: "",
        postalCode: "",
      });
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to add donation.");
    }
  };

  return (
    <div className="container py-4">
      {/* ====== Top Header ====== */}
      <div className="d-flex justify-content-between align-items-center mb-4 p-3 bg-light rounded shadow-sm">
        <h2 className="text-primary fw-bold mb-0">💚 Donation Page</h2>
        <div>
          <button
            className={`btn me-2 ${
              activeTab === "requests" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setActiveTab("requests")}
          >
            View Help Requests
          </button>
          <button
            className={`btn ${
              activeTab === "donations" ? "btn-success" : "btn-outline-success"
            }`}
            onClick={() => setActiveTab("donations")}
          >
            View Donations
          </button>
        </div>
      </div>

      {/* ====== Main Content ====== */}
      {activeTab === "requests" && (
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-info text-white fw-bold">
            Active Help Requests
          </div>
          <div className="card-body">
            {helpRequests.length === 0 ? (
              <p>No active requests found.</p>
            ) : (
              <table className="table table-striped table-hover">
                <thead>
                  <tr>
                    <th>Requester Name</th>
                    <th>Contact</th>
                    <th>Request Type</th>
                    <th>Quantity</th>
                    <th>Location</th>
                  </tr>
                </thead>
                <tbody>
                  {helpRequests.map((req) => (
                    <tr key={req._id}>
                      <td>{req.requesterName}</td>
                      <td>{req.contact}</td>
                      <td>{req.requestType}</td>
                      <td>{req.quantity}</td>
                      <td>{req.city}, {req.state}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {activeTab === "donations" && (
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-success text-white fw-bold">
            Donation History
          </div>
          <div className="card-body">
            {donations.length === 0 ? (
              <p>No donations found.</p>
            ) : (
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Donation Type</th>
                    <th>Quantity</th>
                    <th>Location</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((d) => (
                    <tr key={d._id}>
                      <td>{d.donationType}</td>
                      <td>{d.quantity}</td>
                      <td>{d.city}, {d.state}</td>
                      <td>{new Date(d.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* ====== New Donation Form ====== */}
      <div className="card shadow-sm">
        <div className="card-header bg-warning text-dark fw-bold">
          Add a New Donation
        </div>
        <div className="card-body">
          {message && (
            <div className="alert alert-info text-center">{message}</div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label">Donation Type</label>
                <input
                  type="text"
                  name="donationType"
                  value={formData.donationType}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="e.g., Food, Water"
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Quantity</label>
                <input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-md-4">
                <label className="form-label">State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">District</label>
                <input
                  type="text"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-md-8">
                <label className="form-label">Street</label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Postal Code</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
            </div>

            <center>
              <button type="submit" className="btn btn-warning px-4 fw-bold">
                Submit Donation
              </button>
            </center>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DonationPage;
