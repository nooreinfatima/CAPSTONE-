// import { useState } from "react";
// import axios from "axios";
// import {MapContainer,TileLayer,Marker,Popup} from 'react-leaflet';

// function App() {
//   const [disasters, setDisasters] = useState([]);
//   const [form, setForm] = useState({
//     type: "",
//     location: "",
//     severity: "Low",
//     lat: "",
//     lng: "",
//   });

//   // Fetch disasters
//   useEffect(() => {
//     axios.get("http://localhost:5000/api/disasters")
//       .then(res => setDisasters(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   // Submit disaster
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:5000/api/disasters", form);
//       const res = await axios.get("http://localhost:5000/api/disasters");
//       setDisasters(res.data);
//       setForm({ type: "", location: "", severity: "Low", lat: "", lng: "" });
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div style={{ display: "flex" }}>
//       {/* Left: Form */}
//       <div style={{ width: "30%", padding: "20px", borderRight: "1px solid #ccc" }}>
//         <h2>Report Disaster</h2>
//         <form onSubmit={handleSubmit}>
//           <input
//             placeholder="Type (Flood, Fire...)"
//             value={form.type}
//             onChange={e => setForm({ ...form, type: e.target.value })}
//             required
//           /><br/><br/>
//           <input
//             placeholder="Location (City)"
//             value={form.location}
//             onChange={e => setForm({ ...form, location: e.target.value })}
//             required
//           /><br/><br/>
//           <select
//             value={form.severity}
//             onChange={e => setForm({ ...form, severity: e.target.value })}
//           >
//             <option>Low</option>
//             <option>Medium</option>
//             <option>High</option>
//           </select><br/><br/>
//           <input
//             type="number"
//             placeholder="Latitude"
//             value={form.lat}
//             onChange={e => setForm({ ...form, lat: e.target.value })}
//             required
//           /><br/><br/>
//           <input
//             type="number"
//             placeholder="Longitude"
//             value={form.lng}
//             onChange={e => setForm({ ...form, lng: e.target.value })}
//             required
//           /><br/><br/>
//           <button type="submit">Submit</button>
//         </form>
//       </div>

//       {/* Right: Map */}
//       <div style={{ width: "70%", height: "100vh" }}>
//         <MapContainer center={[20, 77]} zoom={5} style={{ height: "100%", width: "100%" }}>
//           <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//           {disasters.map((d, i) => (
//             <Marker key={i} position={[d.lat, d.lng]}>
//               <Popup>
//                 <b>{d.type}</b><br/>
//                 Location: {d.location}<br/>
//                 Severity: {d.severity}
//               </Popup>
//             </Marker>
//           ))}
//         </MapContainer>
//       </div>
//     </div>
//   );
// }

// export default App;

