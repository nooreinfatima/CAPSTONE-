// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// //styles
// import "../styles/Register.css";

// //components
// import Alert from "../components/Alert";

// const Register = ({ alert, showAlert }) => {
//   const [formData, setFormData] = useState({
//     fullname: "",
//     email: "",
//     phone: "",
//     psw: "",
//     pswRepeat: "",
//     location: "",
//     role: "requester",
//     needs: "",
//     skills: "",
//     availability: "",
//     maxDistance: "",
//     donationType: "",
//     organization: "",
//   });

//   const navigate = useNavigate();

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     try {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: value,
//       }));
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   // Handle form submission
//   const onSubmitHandler = async (e) => {
//     e.preventDefault();
//     try {
//       e.preventDefault();
//       if (formData.psw !== formData.pswRepeat) {
//         showAlert({
//           type: "danger",
//           msg: "Passwords do not match",
//         });
//         return;
//       }

//       const { data } = await axios.post(
//         "http://localhost:5000/api/user/register",
//         formData
//       );

//       showAlert({
//         type: "success",
//         msg: data.success || "Registered successfully!",
//       });

//       navigate("/login", { replace: true });
//     } catch (error) {
//       console.error(error);
//       showAlert({
//         type: "danger",
//         msg:
//           error.response?.data?.error ||
//           "An error occurred during registration.",
//       });
//     }
//   };

//   return (
//     <>
//       <div>
//         <Alert alert={alert} />
//         <form onSubmit={onSubmitHandler}>
//           <div className="container">
//             <p>Please fill this form to create an account</p>
//             <hr />

//             {/* Full Name */}
//             <label htmlFor="fullname">
//               <b>Full Name</b>
//             </label>
//             <input
//               type="text"
//               placeholder="Enter your full name"
//               id="fullname"
//               name="fullname"
//               required
//               onChange={handleChange}
//             />

//             {/* Email */}
//             <label htmlFor="email">
//               <b>Email</b>
//             </label>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               id="email"
//               name="email"
//               required
//               onChange={handleChange}
//             />

//             {/* Phone */}
//             <label htmlFor="phone">
//               <b>Phone Number</b>
//             </label>
//             <input
//               type="tel"
//               placeholder="Enter your Phone Number"
//               id="phone"
//               name="phone"
//               required
//               onChange={handleChange}
//             />

//             {/* Password */}
//             <label htmlFor="psw">
//               <b>Password</b>
//             </label>
//             <input
//               type="password"
//               placeholder="Enter Password"
//               id="psw"
//               name="psw"
//               required
//               onChange={handleChange}
//             />

//             {/* Confirm Password */}
//             <label htmlFor="pswRepeat">
//               <b>Confirm Password</b>
//             </label>
//             <input
//               type="password"
//               placeholder="Re-Enter Password"
//               id="pswRepeat"
//               name="pswRepeat"
//               required
//               onChange={handleChange}
//             />

//             {/* Location */}
//             <div className="mb-3">
//               <label className="form-label">City / Location</label>
//               <input
//                 type="text"
//                 name="location"
//                 className="form-control"
//                 placeholder="Enter city or location"
//                 onChange={handleChange}
//               />
//             </div>

//             {/* Role Selection */}
//             <div className="mb-3">
//               <label className="form-label">Select Role</label>
//               <select
//                 name="role"
//                 className="form-select"
//                 value={formData.role}
//                 onChange={handleChange}
//               >
//                 <option value="requester">Requester</option>
//                 <option value="volunteer">Volunteer</option>
//                 <option value="donor">Donor</option>
//                 <option value="dispatcher">Dispatcher</option>
//               </select>
//             </div>

//             {/* Role-Specific Fields */}
//             {formData.role === "requester" && (
//               <div className="mb-3">
//                 <label className="form-label">Needs</label>
//                 <textarea
//                   name="needs"
//                   className="form-control"
//                   placeholder="What do you need? (e.g., food, water, medical aid)"
//                   onChange={handleChange}
//                 />
//               </div>
//             )}

//             {formData.role === "volunteer" && (
//               <>
//                 <div className="mb-3">
//                   <label className="form-label">Skills</label>
//                   <input
//                     type="text"
//                     name="skills"
//                     className="form-control"
//                     placeholder="Skills (e.g., medical, rescue, logistics)"
//                     onChange={handleChange}
//                   />
//                 </div>
//                 <div className="mb-3">
//                   <label className="form-label">Availability</label>
//                   <input
//                     type="text"
//                     name="availability"
//                     className="form-control"
//                     placeholder="Availability (e.g., weekends, evenings)"
//                     onChange={handleChange}
//                   />
//                 </div>
//                 <div className="mb-3">
//                   <label className="form-label">Max Distance (km)</label>
//                   <input
//                     type="number"
//                     name="maxDistance"
//                     className="form-control"
//                     placeholder="Max travel distance in km"
//                     onChange={handleChange}
//                   />
//                 </div>
//               </>
//             )}

//             {formData.role === "donor" && (
//               <div className="mb-3">
//                 <label className="form-label">Donation Type</label>
//                 <input
//                   type="text"
//                   name="donationType"
//                   className="form-control"
//                   placeholder="Donation type (e.g., food, medical kits, clothes)"
//                   onChange={handleChange}
//                 />
//               </div>
//             )}

//             {formData.role === "dispatcher" && (
//               <div className="mb-3">
//                 <label className="form-label">
//                   Organization / NGO / Govt Dept.
//                 </label>
//                 <input
//                   type="text"
//                   name="organization"
//                   className="form-control"
//                   placeholder="Enter organization name"
//                   onChange={handleChange}
//                 />
//               </div>
//             )}

//             <hr />

//             <p>
//               By creating an account you agree to our{" "}
//               <i>
//                 <a href="#">Terms & Privacy</a>
//               </i>
//             </p>

//             <center>
//               <button type="submit" className="register-btn">
//                 Register
//               </button>
//             </center>
//           </div>

//           <div className="container signin">
//             <p>
//               Already have an account? <Link to="/login">Login</Link>
//             </p>
//           </div>
//         </form>
//       </div>
//     </>
//   );
// };

// export default Register;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
// styles
import "../styles/Register.css";
// components
import Alert from "../components/Alert";

const Register = ({ alert, showAlert }) => {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    psw: "",
    pswRepeat: "",
    location: "",
    role: "requester",
    verificationType: "email", 
    needs: "",
    skills: "",
    availability: "",
    maxDistance: "",
    donationType: "",
    organization: "",
  });

  const navigate = useNavigate();

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // handle form submit
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (formData.psw !== formData.pswRepeat) {
      showAlert({ type: "danger", msg: "Passwords do not match" });
      return;
    }

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/user/register",
        formData
      );

      showAlert({
        type: "success",
        msg:
          data.message ||
          `Registered successfully! Please verify your ${
            formData.verificationType === "email" ? "email" : "phone"
          }.`,
      });

      // ✅ redirect after few seconds
      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 2000);
    } catch (error) {
      console.error(error);
      showAlert({
        type: "danger",
        msg:
          error.response?.data?.error ||
          "An error occurred during registration.",
      });
    }
  };

  return (
    <>
      <div>
        <Alert alert={alert} />
        <form onSubmit={onSubmitHandler}>
          <div className="container">
            <p>Please fill this form to create an account</p>
            <hr />

            {/* Full Name */}
            <label htmlFor="fullname">
              <b>Full Name</b>
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              id="fullname"
              name="fullname"
              required
              onChange={handleChange}
            />

            {/* Email */}
            <label htmlFor="email">
              <b>Email</b>
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              id="email"
              name="email"
              required
              onChange={handleChange}
            />

            {/* Phone */}
            <label htmlFor="phone">
              <b>Phone Number</b>
            </label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              id="phone"
              name="phone"
              required
              onChange={handleChange}
            />

            {/* Password */}
            <label htmlFor="psw">
              <b>Password</b>
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              id="psw"
              name="psw"
              required
              onChange={handleChange}
            />

            {/* Confirm Password */}
            <label htmlFor="pswRepeat">
              <b>Confirm Password</b>
            </label>
            <input
              type="password"
              placeholder="Re-Enter Password"
              id="pswRepeat"
              name="pswRepeat"
              required
              onChange={handleChange}
            />

            {/* Location */}
            <div className="mb-3">
              <label className="form-label">City / Location</label>
              <input
                type="text"
                name="location"
                className="form-control"
                placeholder="Enter city or location"
                onChange={handleChange}
              />
            </div>

            {/* Role */}
            <div className="mb-3">
              <label className="form-label">Select Role</label>
              <select
                name="role"
                className="form-select"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="requester">Requester</option>
                <option value="volunteer">Volunteer</option>
                <option value="donor">Donor</option>
                <option value="dispatcher">Dispatcher</option>
              </select>
            </div>

            {/* Verification Method */}
            <div className="mb-3">
              <label className="form-label">Verify Using</label>
              <select
                name="verificationType"
                className="form-select"
                value={formData.verificationType}
                onChange={handleChange}
              >
                <option value="email">Email</option>
                <option value="phone">Phone (SMS)</option>
              </select>
            </div>

            {/* Role-specific fields */}
            {formData.role === "requester" && (
              <div className="mb-3">
                <label className="form-label">Needs</label>
                <textarea
                  name="needs"
                  className="form-control"
                  placeholder="What do you need? (e.g., food, water, medical aid)"
                  onChange={handleChange}
                />
              </div>
            )}

            {formData.role === "volunteer" && (
              <>
                <div className="mb-3">
                  <label className="form-label">Skills</label>
                  <input
                    type="text"
                    name="skills"
                    className="form-control"
                    placeholder="Skills (e.g., medical, rescue, logistics)"
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Availability</label>
                  <input
                    type="text"
                    name="availability"
                    className="form-control"
                    placeholder="Availability (e.g., weekends, evenings)"
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Max Distance (km)</label>
                  <input
                    type="number"
                    name="maxDistance"
                    className="form-control"
                    placeholder="Max travel distance in km"
                    onChange={handleChange}
                  />
                </div>
              </>
            )}

            {formData.role === "donor" && (
              <div className="mb-3">
                <label className="form-label">Donation Type</label>
                <input
                  type="text"
                  name="donationType"
                  className="form-control"
                  placeholder="Donation type (e.g., food, medical kits, clothes)"
                  onChange={handleChange}
                />
              </div>
            )}

            {formData.role === "dispatcher" && (
              <div className="mb-3">
                <label className="form-label">
                  Organization / NGO / Govt Dept.
                </label>
                <input
                  type="text"
                  name="organization"
                  className="form-control"
                  placeholder="Enter organization name"
                  onChange={handleChange}
                />
              </div>
            )}

            <hr />

            <p>
              By creating an account you agree to our{" "}
              <i>
                <a href="#">Terms & Privacy</a>
              </i>
            </p>

            <center>
              <button type="submit" className="register-btn">
                Register
              </button>
            </center>
          </div>

          <div className="container signin">
            <p>
              Already have an account? <Link to="/">Login</Link>
            </p>
          </div>
        </form>
      </div>
    </>
  );
};

export default Register;
