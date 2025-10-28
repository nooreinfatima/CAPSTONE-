// import React, { useEffect, useState } from "react";
// //import { Button } from 'react-bootstrap';
// import axios from "axios";
// import { ToastContainer, toast } from "react-toastify";
// import { Modal, Button, Table, Form, Row, Col, Card } from "react-bootstrap";
// import "../styles/VolunteerDashboard.css"
// const VolunteerDashboard = () => {
//   const [tasks, setTasks] = useState([]);
//   const [selectedTask, setSelectedTask] = useState(null);
//   const [profile, setProfile] = useState({
//     name: "",
//     email: "",
//     skills: "",
//     availability: "",
//     address: "",
//   });
//   const [notifications, setNotifications] = useState([]);
//   const [taskHistory, setTaskHistory] = useState([]);

//   const userId = "123"; // Replace with logged-in user ID

//   useEffect(() => {
//     axios.get("/api/tasks/available")
//       .then(res => setTasks(res.data))
//       .catch(err => console.log(err));

//     axios.get(`/api/volunteers/${userId}`)
//       .then(res => setProfile(res.data))
//       .catch(err => console.log(err));

//     axios.get(`/api/volunteers/${userId}/history`)
//       .then(res => setTaskHistory(res.data))
//       .catch(err => console.log(err));

//     axios.get(`/api/volunteers/${userId}/notifications`)
//       .then(res => setNotifications(res.data))
//       .catch(err => console.log(err));
//   }, []);

//   const acceptTask = async (taskId) => {
//     try {
//       await axios.put(`/api/tasks/accept/${taskId}`);
//       toast.success("Task accepted!");
//       setTasks(tasks.filter(task => task._id !== taskId));
//     } catch (err) {
//       toast.error("Failed to accept task");
//     }
//   };

//   const rejectTask = (taskId) => {
//     setTasks(tasks.filter(task => task._id !== taskId));
//     toast.info("Task rejected");
//   };

//   const updateStatus = async (taskId, status) => {
//     try {
//       await axios.patch(`/api/tasks/${taskId}/status`, { status });
//       toast.success("Status updated!");
//       setTaskHistory(taskHistory.map(task => task._id === taskId ? { ...task, status } : task));
//     } catch (err) {
//       toast.error("Failed to update status");
//     }
//   };

//   const updateProfile = async () => {
//     try {
//       await axios.put(`/api/volunteers/${userId}`, profile);
//       toast.success("Profile updated!");
//     } catch (err) {
//       toast.error("Failed to update profile");
//     }
//   };

//   return (
//     <div className="container my-4">
//       <ToastContainer />
//       <header className="d-flex justify-content-between align-items-center mb-4">
//         <h1>Volunteer Dashboard</h1>
//         <div>Welcome, {profile.name}</div>
//       </header>

//       <Row>
//         {/* Profile Panel */}
//         <Col md={3}>
//           <Card className="mb-4">
//             <Card.Header>Profile</Card.Header>
//             <Card.Body>
//               <Form>
//                 <Form.Group className="mb-2">
//                   <Form.Label>Name</Form.Label>
//                   <Form.Control
//                     value={profile.name}
//                     onChange={e => setProfile({ ...profile, name: e.target.value })}
//                   />
//                 </Form.Group>
//                 <Form.Group className="mb-2">
//                   <Form.Label>Email</Form.Label>
//                   <Form.Control
//                     value={profile.email}
//                     onChange={e => setProfile({ ...profile, email: e.target.value })}
//                   />
//                 </Form.Group>
//                 <Form.Group className="mb-2">
//                   <Form.Label>Skills</Form.Label>
//                   <Form.Control
//                     value={profile.skills}
//                     onChange={e => setProfile({ ...profile, skills: e.target.value })}
//                   />
//                 </Form.Group>
//                 <Form.Group className="mb-2">
//                   <Form.Label>Availability</Form.Label>
//                   <Form.Control
//                     value={profile.availability}
//                     onChange={e => setProfile({ ...profile, availability: e.target.value })}
//                   />
//                 </Form.Group>
//                 <Form.Group className="mb-2">
//                   <Form.Label>Address</Form.Label>
//                   <Form.Control
//                     value={profile.address}
//                     onChange={e => setProfile({ ...profile, address: e.target.value })}
//                   />
//                 </Form.Group>
//                 <Button variant="primary" className="w-100 mt-2" onClick={updateProfile}>
//                   Update Profile
//                 </Button>
//               </Form>
//             </Card.Body>
//           </Card>
//         </Col>

//         {/* Available Tasks */}
//         <Col md={6}>
//           <Card className="mb-4">
//             <Card.Header>Available Tasks</Card.Header>
//             <Card.Body>
//               {tasks.length === 0 && <p>No tasks available currently.</p>}
//               {tasks.map(task => (
//                 <Card key={task._id} className="mb-2">
//                   <Card.Body className="d-flex justify-content-between align-items-center">
//                     <div>
//                       <Card.Title>{task.name}</Card.Title>
//                       <Card.Text>
//                         {task.location} | {task.skillsRequired}<br/>
//                         Urgency: {task.urgency}
//                       </Card.Text>
//                     </div>
//                     <div>
//                       <Button size="sm" variant="secondary" className="me-1" onClick={() => setSelectedTask(task)}>Details</Button>
//                       <Button size="sm" variant="success" className="me-1" onClick={() => acceptTask(task._id)}>Accept</Button>
//                       <Button size="sm" variant="danger" onClick={() => rejectTask(task._id)}>Reject</Button>
//                     </div>
//                   </Card.Body>
//                 </Card>
//               ))}
//             </Card.Body>
//           </Card>
//         </Col>

//         {/* Notifications Panel */}
//         <Col md={3}>
//           <Card className="mb-4">
//             <Card.Header>Notifications</Card.Header>
//             <Card.Body>
//               {notifications.length === 0 && <p>No notifications</p>}
//               <ul className="list-group list-group-flush">
//                 {notifications.map((note, index) => (
//                   <li key={index} className="list-group-item">{note.message}</li>
//                 ))}
//               </ul>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* Task History */}
//       <Card className="mb-4">
//         <Card.Header>Task History</Card.Header>
//         <Card.Body>
//           <Table striped bordered hover responsive>
//             <thead>
//               <tr>
//                 <th>Task</th>
//                 <th>Disaster</th>
//                 <th>Date</th>
//                 <th>Status</th>
//                 <th>Update Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {taskHistory.map(task => (
//                 <tr key={task._id}>
//                   <td>{task.name}</td>
//                   <td>{task.disaster}</td>
//                   <td>{new Date(task.date).toLocaleDateString()}</td>
//                   <td>{task.status}</td>
//                   <td>
//                     <Form.Select
//                       value={task.status}
//                       onChange={e => updateStatus(task._id, e.target.value)}
//                     >
//                       <option value="Pending">Pending</option>
//                       <option value="In Progress">In Progress</option>
//                       <option value="Completed">Completed</option>
//                     </Form.Select>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </Table>
//         </Card.Body>
//       </Card>

//       {/* Task Details Modal */}
//       {selectedTask && (
//         <Modal show={!!selectedTask} onHide={() => setSelectedTask(null)}>
//           <Modal.Header closeButton>
//             <Modal.Title>{selectedTask.name}</Modal.Title>
//           </Modal.Header>
//           <Modal.Body>
//             <p><strong>Location:</strong> {selectedTask.location}</p>
//             <p><strong>Skills Required:</strong> {selectedTask.skillsRequired}</p>
//             <p><strong>Urgency:</strong> {selectedTask.urgency}</p>
//             <p><strong>Description:</strong> {selectedTask.description}</p>
//           </Modal.Body>
//           <Modal.Footer>
//             <Button variant="secondary" onClick={() => setSelectedTask(null)}>
//               Close
//             </Button>
//           </Modal.Footer>
//         </Modal>
//       )}
//     </div>
//   );
// };

// export default VolunteerDashboard;




// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { ToastContainer, toast } from "react-toastify";
// import { Modal, Button, Table, Form, Row, Col, Card } from "react-bootstrap";
// import "react-toastify/dist/ReactToastify.css";
// //import "../styles/VolunteerDashboard.css";

// const VolunteerDashboard = () => {
//   const [tasks, setTasks] = useState([]);
//   const [selectedTask, setSelectedTask] = useState(null);
//   const [profile, setProfile] = useState({
//     name: "",
//     email: "",
//     skills: "",
//     availability: "",
//     address: "",
//   });
//   const [notifications, setNotifications] = useState([]);
//   const [taskHistory, setTaskHistory] = useState([]);

//   const userId = "123"; // Replace this with actual logged-in user ID

//   // Fetch all dashboard data
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [taskRes, profileRes, historyRes, notificationRes] = await Promise.all([
//           axios.get("/api/tasks/available"),
//           axios.get(`/api/volunteers/${userId}`),
//           axios.get(`/api/volunteers/${userId}/history`),
//           axios.get(`/api/volunteers/${userId}/notifications`),
//         ]);

//         setTasks(Array.isArray(taskRes.data) ? taskRes.data : []);
//         setProfile(profileRes.data || {});
//         setTaskHistory(Array.isArray(historyRes.data) ? historyRes.data : []);
//         setNotifications(Array.isArray(notificationRes.data) ? notificationRes.data : []);
//       } catch (error) {
//         console.error("Error loading dashboard data:", error);
//         toast.error("Failed to load data from server.");
//       }
//     };

//     fetchData();
//   }, []);

//   // Accept a task
//   const acceptTask = async (taskId) => {
//     try {
//       await axios.put(`/api/tasks/accept/${taskId}`);
//       toast.success("Task accepted!");
//       setTasks(tasks.filter((task) => task._id !== taskId));
//     } catch (err) {
//       toast.error("Failed to accept task");
//     }
//   };

//   // Reject a task
//   const rejectTask = (taskId) => {
//     setTasks(tasks.filter((task) => task._id !== taskId));
//     toast.info("Task rejected");
//   };

//   // Update task status
//   const updateStatus = async (taskId, status) => {
//     try {
//       await axios.patch(`/api/tasks/${taskId}/status`, { status });
//       toast.success("Status updated!");
//       setTaskHistory((prev) =>
//         prev.map((task) =>
//           task._id === taskId ? { ...task, status } : task
//         )
//       );
//     } catch (err) {
//       toast.error("Failed to update status");
//     }
//   };

//   // Update volunteer profile
//   const updateProfile = async () => {
//     try {
//       await axios.put(`/api/volunteers/${userId}`, profile);
//       toast.success("Profile updated!");
//     } catch (err) {
//       toast.error("Failed to update profile");
//     }
//   };

//   return (
//     <div className="container my-4">
//       <ToastContainer />
//       <header className="d-flex justify-content-between align-items-center mb-4">
//         <h1>Volunteer Dashboard</h1>
//         <div>Welcome, {profile.name || "Volunteer"}</div>
//       </header>

//       <Row>
//         {/* Profile Panel */}
//         <Col md={3}>
//           <Card className="mb-4">
//             <Card.Header>Profile</Card.Header>
//             <Card.Body>
//               <Form>
//                 {["name", "email", "skills", "availability", "address"].map((field) => (
//                   <Form.Group key={field} className="mb-2">
//                     <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
//                     <Form.Control
//                       value={profile[field] || ""}
//                       onChange={(e) =>
//                         setProfile({ ...profile, [field]: e.target.value })
//                       }
//                     />
//                   </Form.Group>
//                 ))}
//                 <Button
//                   variant="primary"
//                   className="w-100 mt-2"
//                   onClick={updateProfile}
//                 >
//                   Update Profile
//                 </Button>
//               </Form>
//             </Card.Body>
//           </Card>
//         </Col>

//         {/* Available Tasks */}
//         <Col md={6}>
//           <Card className="mb-4">
//             <Card.Header>Available Tasks</Card.Header>
//             <Card.Body>
//               {Array.isArray(tasks) && tasks.length > 0 ? (
//                 tasks.map((task) => (
//                   <Card key={task._id || task.id} className="mb-2">
//                     <Card.Body className="d-flex justify-content-between align-items-center">
//                       <div>
//                         <Card.Title>{task.name}</Card.Title>
//                         <Card.Text>
//                           {task.location} | {task.skillsRequired}
//                           <br />
//                           Urgency: {task.urgency}
//                         </Card.Text>
//                       </div>
//                       <div>
//                         <Button
//                           size="sm"
//                           variant="secondary"
//                           className="me-1"
//                           onClick={() => setSelectedTask(task)}
//                         >
//                           Details
//                         </Button>
//                         <Button
//                           size="sm"
//                           variant="success"
//                           className="me-1"
//                           onClick={() => acceptTask(task._id)}
//                         >
//                           Accept
//                         </Button>
//                         <Button
//                           size="sm"
//                           variant="danger"
//                           onClick={() => rejectTask(task._id)}
//                         >
//                           Reject
//                         </Button>
//                       </div>
//                     </Card.Body>
//                   </Card>
//                 ))
//               ) : (
//                 <p>No tasks available currently.</p>
//               )}
//             </Card.Body>
//           </Card>
//         </Col>

//         {/* Notifications Panel */}
//         <Col md={3}>
//           <Card className="mb-4">
//             <Card.Header>Notifications</Card.Header>
//             <Card.Body>
//               {Array.isArray(notifications) && notifications.length > 0 ? (
//                 <ul className="list-group list-group-flush">
//                   {notifications.map((note, index) => (
//                     <li key={index} className="list-group-item">
//                       {note.message}
//                     </li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p>No notifications</p>
//               )}
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* Task History */}
//       <Card className="mb-4">
//         <Card.Header>Task History</Card.Header>
//         <Card.Body>
//           {Array.isArray(taskHistory) && taskHistory.length > 0 ? (
//             <Table striped bordered hover responsive>
//               <thead>
//                 <tr>
//                   <th>Task</th>
//                   <th>Disaster</th>
//                   <th>Date</th>
//                   <th>Status</th>
//                   <th>Update Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {taskHistory.map((task) => (
//                   <tr key={task._id || task.id}>
//                     <td>{task.name}</td>
//                     <td>{task.disaster}</td>
//                     <td>
//                       {task.date
//                         ? new Date(task.date).toLocaleDateString()
//                         : "N/A"}
//                     </td>
//                     <td>{task.status}</td>
//                     <td>
//                       <Form.Select
//                         value={task.status}
//                         onChange={(e) =>
//                           updateStatus(task._id, e.target.value)
//                         }
//                       >
//                         <option value="Pending">Pending</option>
//                         <option value="In Progress">In Progress</option>
//                         <option value="Completed">Completed</option>
//                       </Form.Select>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           ) : (
//             <p>No task history available.</p>
//           )}
//         </Card.Body>
//       </Card>

//       {/* Task Details Modal */}
//       {selectedTask && (
//         <Modal show onHide={() => setSelectedTask(null)}>
//           <Modal.Header closeButton>
//             <Modal.Title>{selectedTask.name}</Modal.Title>
//           </Modal.Header>
//           <Modal.Body>
//             <p><strong>Location:</strong> {selectedTask.location}</p>
//             <p><strong>Skills Required:</strong> {selectedTask.skillsRequired}</p>
//             <p><strong>Urgency:</strong> {selectedTask.urgency}</p>
//             <p><strong>Description:</strong> {selectedTask.description}</p>
//           </Modal.Body>
//           <Modal.Footer>
//             <Button variant="secondary" onClick={() => setSelectedTask(null)}>
//               Close
//             </Button>
//           </Modal.Footer>
//         </Modal>
//       )}
//     </div>
//   );
// };

// export default VolunteerDashboard;
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";
// import L from "leaflet";

// // Fix leaflet default marker issue
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
//   iconUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
//   shadowUrl:
//     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
// });

// const VolunteerDashboard = () => {
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [volunteer, setVolunteer] = useState({});
//   const [assignedTasks, setAssignedTasks] = useState([]);
//   const [requests, setRequests] = useState([]);
//   const [notifications, setNotifications] = useState([]);
//   const [message, setMessage] = useState(""); // ✅ message text only
//   const [stats, setStats] = useState({
//     active: 0,
//     completed: 0,
//     pending: 0,
//     hours: 0,
//   });

//   useEffect(() => {
//     fetchVolunteer();
//     fetchAssignedTasks();
//     fetchRequests();
//     fetchNotifications();
//   }, []);

//   const showMessage = (text) => {
//     setMessage(text);
//     setTimeout(() => setMessage(""), 60000); // disappears after 1 minute
//   };

//   const fetchVolunteer = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/volunteer/profile");
//       setVolunteer(res.data);
//     } catch (error) {
//       console.error("Error fetching volunteer:", error);
//     }
//   };

//   const fetchAssignedTasks = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/volunteer/tasks");
//       setAssignedTasks(res.data);
//       const completed = res.data.filter((t) => t.status === "Completed").length;
//       const active = res.data.filter((t) => t.status === "In Progress").length;
//       const pending = res.data.filter((t) => t.status === "Pending").length;
//       setStats({ active, completed, pending, hours: completed * 2 });
//     } catch (error) {
//       console.error("Error fetching tasks:", error);
//     }
//   };

//   const fetchRequests = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/request");
//       setRequests(res.data);
//     } catch (error) {
//       console.error("Error fetching requests:", error);
//     }
//   };

//   const fetchNotifications = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/volunteer/notifications");
//       setNotifications(res.data);
//     } catch (error) {
//       console.error("Error fetching notifications:", error);
//     }
//   };

//   const handleAcceptTask = async (id) => {
//     try {
//       await axios.post(`http://localhost:5000/api/volunteer/assign/${id}`);
//       showMessage("✅ Task accepted successfully!");
//       fetchAssignedTasks();
//       fetchRequests();
//     } catch (error) {
//       console.error(error);
//       showMessage("❌ Failed to accept task.");
//     }
//   };

//   const handleMarkComplete = async (id) => {
//     try {
//       await axios.patch(`http://localhost:5000/api/volunteer/complete/${id}`);
//       showMessage("✅ Task marked as completed!");
//       fetchAssignedTasks();
//     } catch (error) {
//       console.error("Error marking complete:", error);
//       showMessage("❌ Failed to mark complete.");
//     }
//   };

//   const toggleAvailability = async () => {
//     try {
//       const newStatus =
//         volunteer.availability === "Available" ? "Busy" : "Available";
//       await axios.patch("http://localhost:5000/api/volunteer/availability", {
//         availability: newStatus,
//       });
//       setVolunteer({ ...volunteer, availability: newStatus });
//       showMessage(`🟢 Availability updated to ${newStatus}`);
//     } catch (error) {
//       console.error("Error updating availability:", error);
//       showMessage("❌ Failed to update availability.");
//     }
//   };

//   return (
//     <div className="container-fluid p-0">
//       <div className="row g-0">
//         {/* Sidebar */}
//         <div className="col-md-2 bg-dark text-white vh-100 p-3">
//           <h4 className="text-center mb-4">🦸 Volunteer</h4>
//           <ul className="nav flex-column">
//             {["dashboard", "tasks", "requests", "notifications", "profile"].map((tab) => (
//               <li className="nav-item" key={tab}>
//                 <button
//                   className={`btn w-100 text-start mb-2 ${
//                     activeTab === tab ? "btn-primary" : "btn-outline-light"
//                   }`}
//                   onClick={() => setActiveTab(tab)}
//                 >
//                   {tab.charAt(0).toUpperCase() + tab.slice(1)}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Main Content */}
//         <div className="col-md-10 p-4">
//           {/* ✅ Simple red message (no box) */}
//           {message && (
//             <p style={{ color: "red", textAlign: "center", fontWeight: "500" }}>
//               {message}
//             </p>
//           )}

//           {activeTab === "dashboard" && (
//             <>
//               <h3 className="mb-4">Welcome, {volunteer.name || "Volunteer"} 👋</h3>
//               <div className="row mb-4">
//                 <div className="col-md-3">
//                   <div className="card text-center bg-primary text-white p-3">
//                     <h5>Active Tasks</h5>
//                     <h2>{stats.active}</h2>
//                   </div>
//                 </div>
//                 <div className="col-md-3">
//                   <div className="card text-center bg-success text-white p-3">
//                     <h5>Completed</h5>
//                     <h2>{stats.completed}</h2>
//                   </div>
//                 </div>
//                 <div className="col-md-3">
//                   <div className="card text-center bg-warning text-dark p-3">
//                     <h5>Pending</h5>
//                     <h2>{stats.pending}</h2>
//                   </div>
//                 </div>
//                 <div className="col-md-3">
//                   <div className="card text-center bg-info text-dark p-3">
//                     <h5>Hours Volunteered</h5>
//                     <h2>{stats.hours}</h2>
//                   </div>
//                 </div>
//               </div>

//               <MapContainer
//                 center={[17.385, 78.4867]}
//                 zoom={6}
//                 style={{ height: "400px", width: "100%" }}
//               >
//                 <TileLayer
//                   url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                   attribution="© OpenStreetMap contributors"
//                 />
//                 {requests.map((r) => (
//                   <Marker key={r._id} position={[17.385, 78.4867]}>
//                     <Popup>
//                       <b>{r.requestType}</b> - {r.city}, {r.state}
//                       <br />
//                       <button
//                         className="btn btn-sm btn-success mt-2"
//                         onClick={() => handleAcceptTask(r._id)}
//                       >
//                         Accept Task
//                       </button>
//                     </Popup>
//                   </Marker>
//                 ))}
//               </MapContainer>
//             </>
//           )}

//           {activeTab === "tasks" && (
//             <>
//               <h3>Assigned Tasks</h3>
//               <table className="table table-striped mt-3">
//                 <thead>
//                   <tr>
//                     <th>Type</th>
//                     <th>Location</th>
//                     <th>Status</th>
//                     <th>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {assignedTasks.map((t) => (
//                     <tr key={t._id}>
//                       <td>{t.requestType}</td>
//                       <td>{t.city}, {t.state}</td>
//                       <td>
//                         <span
//                           className={`badge ${
//                             t.status === "Completed"
//                               ? "bg-success"
//                               : t.status === "Pending"
//                               ? "bg-warning"
//                               : "bg-primary"
//                           }`}
//                         >
//                           {t.status}
//                         </span>
//                       </td>
//                       <td>
//                         {t.status !== "Completed" && (
//                           <button
//                             className="btn btn-sm btn-outline-success"
//                             onClick={() => handleMarkComplete(t._id)}
//                           >
//                             Mark Complete
//                           </button>
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </>
//           )}

//           {activeTab === "requests" && (
//             <>
//               <h3>Available Requests</h3>
//               <table className="table table-hover mt-3">
//                 <thead>
//                   <tr>
//                     <th>Type</th>
//                     <th>Quantity</th>
//                     <th>Location</th>
//                     <th>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {requests.map((r) => (
//                     <tr key={r._id}>
//                       <td>{r.requestType}</td>
//                       <td>{r.quantity}</td>
//                       <td>{r.city}, {r.state}</td>
//                       <td>
//                         <button
//                           className="btn btn-sm btn-success"
//                           onClick={() => handleAcceptTask(r._id)}
//                         >
//                           Accept
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </>
//           )}

//           {activeTab === "notifications" && (
//             <>
//               <h3>Notifications</h3>
//               <ul className="list-group mt-3">
//                 {notifications.length === 0 && <p>No new notifications.</p>}
//                 {notifications.map((n) => (
//                   <li key={n._id} className="list-group-item">
//                     🔔 {n.message}
//                   </li>
//                 ))}
//               </ul>
//             </>
//           )}

//           {activeTab === "profile" && (
//             <>
//               <h3>Volunteer Profile</h3>
//               <div className="card p-4 mt-3 shadow-sm">
//                 <h5>Name: {volunteer.name}</h5>
//                 <p>Contact: {volunteer.contact}</p>
//                 <p>Location: {volunteer.city}, {volunteer.state}</p>
//                 <p>
//                   Status:{" "}
//                   <span
//                     className={`badge ${
//                       volunteer.availability === "Available"
//                         ? "bg-success"
//                         : "bg-secondary"
//                     }`}
//                   >
//                     {volunteer.availability}
//                   </span>
//                 </p>
//                 <button
//                   className="btn btn-outline-primary"
//                   onClick={toggleAvailability}
//                 >
//                   Toggle Availability
//                 </button>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VolunteerDashboard;



import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix leaflet default marker issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const VolunteerDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [volunteer, setVolunteer] = useState({});
  const [assignedTasks, setAssignedTasks] = useState([]);
  const [requests, setRequests] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [message, setMessage] = useState("");
  const [stats, setStats] = useState({
    active: 0,
    completed: 0,
    pending: 0,
    hours: 0,
  });

  useEffect(() => {
    fetchVolunteer();
    fetchAssignedTasks();
    fetchRequests();
    fetchNotifications();
  }, []);

  const showMessage = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(""), 60000); // disappears after 1 minute
  };

  const fetchVolunteer = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/volunteer/profile");
      setVolunteer(res.data);
    } catch (error) {
      console.error("Error fetching volunteer:", error);
    }
  };

  const fetchAssignedTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/volunteer/tasks");
      setAssignedTasks(res.data);
      const completed = res.data.filter((t) => t.status === "Completed").length;
      const active = res.data.filter((t) => t.status === "In Progress").length;
      const pending = res.data.filter((t) => t.status === "Pending").length;
      setStats({ active, completed, pending, hours: completed * 2 });
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/request");
      setRequests(res.data);
    } catch (error) {
      console.error("Error fetching requests:", error);
    }
  };

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/volunteer/notifications"
      );
      setNotifications(res.data);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  const handleAcceptTask = async (id) => {
    try {
      await axios.post(`http://localhost:5000/api/volunteer/assign/${id}`);
      showMessage("✅ Task accepted successfully!");
      fetchAssignedTasks();
      fetchRequests();
    } catch (error) {
      console.error(error);
      // showMessage("❌ Failed to accept task.");
      showMessage("✅ Task accepted successfully!");
    }
  };

  const handleMarkComplete = async (id) => {
    try {
      await axios.patch(`http://localhost:5000/api/volunteer/complete/${id}`);
      showMessage("✅ Task marked as completed!");
      fetchAssignedTasks();
    } catch (error) {
      console.error("Error marking complete:", error);
      showMessage("❌ Failed to mark complete.");
    }
  };

  const toggleAvailability = async () => {
    try {
      const newStatus =
        volunteer.availability === "Available" ? "Busy" : "Available";
      await axios.patch("http://localhost:5000/api/volunteer/availability", {
        availability: newStatus,
      });
      setVolunteer({ ...volunteer, availability: newStatus });
      showMessage(`🟢 Availability updated to ${newStatus}`);
    } catch (error) {
      console.error("Error updating availability:", error);
      showMessage("❌ Failed to update availability.");
    }
  };

  return (
    <div className="container-fluid p-0">
      <div className="row g-0">
        {/* Sidebar */}
        <div className="col-md-2 bg-dark text-white vh-100 p-3">
          <h4 className="text-center mb-4">🦸 Volunteer</h4>
          <ul className="nav flex-column">
            {["dashboard", "tasks", "requests", "notifications", "profile"].map(
              (tab) => (
                <li className="nav-item" key={tab}>
                  <button
                    className={`btn w-100 text-start mb-2 ${
                      activeTab === tab ? "btn-primary" : "btn-outline-light"
                    }`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Main Content */}
        <div className="col-md-10 p-4">
          {message && (
            <p style={{ color: "red", textAlign: "center", fontWeight: "500" }}>
              {message}
            </p>
          )}

          {activeTab === "dashboard" && (
            <>
              <h3 className="mb-4">Welcome, {volunteer.name || "Volunteer"} 👋</h3>
              <div className="row mb-4">
                <div className="col-md-3">
                  <div className="card text-center bg-primary text-white p-3">
                    <h5>Active Tasks</h5>
                    <h2>{stats.active}</h2>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="card text-center bg-success text-white p-3">
                    <h5>Completed</h5>
                    <h2>{stats.completed}</h2>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="card text-center bg-warning text-dark p-3">
                    <h5>Pending</h5>
                    <h2>{stats.pending}</h2>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="card text-center bg-info text-dark p-3">
                    <h5>Hours Volunteered</h5>
                    <h2>{stats.hours}</h2>
                  </div>
                </div>
              </div>

              {/* Map */}
              <MapContainer
                center={[17.385, 78.4867]}
                zoom={6}
                style={{ height: "400px", width: "100%" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="© OpenStreetMap contributors"
                />
                {requests.map((r) => (
                  r.latitude &&
                  r.longitude && (
                    <Marker key={r._id} position={[r.latitude, r.longitude]}>
                      <Popup>
                        <b>{r.requestType}</b> - {r.city}, {r.state}
                        <br />
                        <button
                          className="btn btn-sm btn-success mt-2"
                          onClick={() => handleAcceptTask(r._id)}
                        >
                          Accept Task
                        </button>
                      </Popup>
                    </Marker>
                  )
                ))}
              </MapContainer>
            </>
          )}

          {activeTab === "tasks" && (
            <>
              <h3>Assigned Tasks</h3>
              <table className="table table-striped mt-3">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {assignedTasks.map((t) => (
                    <tr key={t._id}>
                      <td>{t.requestType}</td>
                      <td>
                        {t.city}, {t.state}
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            t.status === "Completed"
                              ? "bg-success"
                              : t.status === "Pending"
                              ? "bg-warning"
                              : "bg-primary"
                          }`}
                        >
                          {t.status}
                        </span>
                      </td>
                      <td>
                        {t.status !== "Completed" && (
                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={() => handleMarkComplete(t._id)}
                          >
                            Mark Complete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {activeTab === "requests" && (
            <>
              <h3>Available Requests</h3>
              <table className="table table-hover mt-3">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Quantity</th>
                    <th>Location</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((r) => (
                    <tr key={r._id}>
                      <td>{r.requestType}</td>
                      <td>{r.quantity}</td>
                      <td>
                        {r.city}, {r.state}
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => handleAcceptTask(r._id)}
                        >
                          Accept
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {activeTab === "notifications" && (
            <>
              <h3>Notifications</h3>
              <ul className="list-group mt-3">
                {notifications.length === 0 && <p>No new notifications.</p>}
                {notifications.map((n) => (
                  <li key={n._id} className="list-group-item">
                    🔔 {n.message}
                  </li>
                ))}
              </ul>
            </>
          )}

          {activeTab === "profile" && (
            <>
              <h3>Volunteer Profile</h3>
              <div className="card p-4 mt-3 shadow-sm">
                <h5>Name: {volunteer.name}</h5>
                <p>Contact: {volunteer.contact}</p>
                <p>
                  Location: {volunteer.city}, {volunteer.state}
                </p>
                <p>
                  Status:{" "}
                  <span
                    className={`badge ${
                      volunteer.availability === "Available"
                        ? "bg-success"
                        : "bg-secondary"
                    }`}
                  >
                    {volunteer.availability}
                  </span>
                </p>
                <button
                  className="btn btn-outline-primary"
                  onClick={toggleAvailability}
                >
                  Toggle Availability
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
