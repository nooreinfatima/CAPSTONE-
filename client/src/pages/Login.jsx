// import { useState } from "react";
// import axios from "axios";
// import '../styles/Login.css';


// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       const res = await axios.post("http://localhost:5000/login", formData);

//       localStorage.setItem("token", res.data.token);

//       alert("✅ Login successful!");
//       console.log(res.data);

//       // Redirect user based on role
//       if (res.data.user.role === "requester") {
//         window.location.href = "/dashboard/requester";
//       } else if (res.data.user.role === "volunteer") {
//         window.location.href = "/dashboard/volunteer";
//       } else if (res.data.user.role === "donor") {
//         window.location.href = "/dashboard/donor";
//       } else {
//         window.location.href = "/dashboard/dispatcher";
//       }
//     } catch (error) {
//       console.error(error);
//       alert("❌ Invalid email or password!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="login-container d-flex justify-content-center align-items-center">
//       <div className="card login-card shadow-lg p-4">
//         <h2 className="text-center text-primary mb-4">Login</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="form-group mb-3">
//             <label htmlFor="email" className="form-label fw-semibold">
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               placeholder="Enter your email"
//               className="form-control"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group mb-3">
//             <label htmlFor="password" className="form-label fw-semibold">
//               Password
//             </label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               placeholder="Enter your password"
//               className="form-control"
//               value={formData.password}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="btn btn-primary w-100"
//             disabled={loading}
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>

//         <p className="text-center mt-3 text-muted">
//           Don’t have an account?{" "}
//           <a href="/Register" className="text-decoration-none text-primary">
//             Register
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


// // const Login = () => {
// //   const [formData, setFormData] = useState({
// //     email: "",
// //     password: "",
// //   });

// //   const [loading, setLoading] = useState(false);

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true);
// //     try {
// //       const res = await axios.post("http://localhost:5000/login", formData);
      
// //       // Store token (in localStorage for now)
// //       localStorage.setItem("token", res.data.token);

// //       alert("✅ Login successful!");
// //       console.log(res.data);

// //       // Redirect user (adjust based on role)
// //       if (res.data.user.role === "requester") {
// //         window.location.href = "/dashboard/requester";
// //       } else if (res.data.user.role === "volunteer") {
// //         window.location.href = "/dashboard/volunteer";
// //       } else if (res.data.user.role === "donor") {
// //         window.location.href = "/dashboard/donor";
// //       } else {
// //         window.location.href = "/dashboard/dispatcher";
// //       }

// //     } catch (error) {
// //       console.error(error);
// //       alert("❌ Invalid email or password!");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
// //       <form
// //         onSubmit={handleSubmit}
// //         className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md space-y-4"
// //       >
// //         <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
// //           <h2 className="text-2xl font-bold text-center text-blue-700">
// //             Login
// //           </h2>
// //           <form className="space-y-4">
// //             <div>
// //               <label
// //                 htmlFor="email"
// //                 className="block text-5m font-medium text-gray-700"
// //               >
// //                 Email
// //               </label>
// //               <input
// //                 type="email"
// //                 id="email"
// //                 placeholder="Enter your email"
// //                 className="mt-1 w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //               />
// //             </div>
// //             <div>
// //               <label
// //                 htmlFor="password"
// //                 className="block text-5m font-medium text-gray-700"
// //               >
// //                 Password
// //               </label>
// //               <input
// //                 type="password"
// //                 id="password"
// //                 placeholder="Enter your password"
// //                 className="mt-1 w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //               />
// //             </div>

// //             <button
// //               type="submit"
// //               className="w-full py-2 mt-4 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition"
// //             >
// //               {" "}
// //               Login
// //             </button>
// //           </form>
// //         </div>
// //         <p className="text-center text-gray-600 text-sm">
// //           Don’t have an account?{" "}
// //           <a href="/Register" className="text-blue-600 hover:underline">
// //             Register
// //           </a>
// //         </p>
// //       </form>
// //     </div>
// //   );
// // };

// // export default Login;
// // import React, { useState } from "react";

// // const Login = () => {
// //   const [formData, setFormData] = useState({ email: "", password: "" });

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.name]: e.target.value });
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     console.log("Login Data:", formData);
// //     // TODO: connect with your backend API (Express + MongoDB)
// //   };

// //   return (
// //     <div className="flex min-h-screen items-center justify-center bg-gray-100">
// //       <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg">
// //         {/* Logo / Title */}
// //         <div className="text-center">
// //           <div className="flex justify-center mb-2">
// //             <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
// //               <span className="text-white font-bold text-xl">AI</span>
// //             </div>
// //           </div>
// //           <h1 className="text-2xl font-bold text-gray-900">DisasterAI</h1>
// //           <p className="text-sm text-gray-500">Response Platform</p>
// //         </div>

// //         {/* Welcome Text */}
// //         <div>
// //           <h2 className="mt-4 text-xl font-semibold text-gray-900 text-center">
// //             Welcome back
// //           </h2>
// //           <p className="text-sm text-gray-600 text-center">
// //             Login to your account to continue
// //           </p>
// //         </div>

// //         {/* Form */}
// //         <form onSubmit={handleSubmit} className="mt-6 space-y-4">
// //           {/* Email */}
// //           <div>
// //             <label
// //               htmlFor="email"
// //               className="block text-sm font-medium text-gray-700"
// //             >
// //               Email
// //             </label>
// //             <input
// //               type="email"
// //               name="email"
// //               value={formData.email}
// //               onChange={handleChange}
// //               placeholder="Enter your email"
// //               className="mt-1 block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
// //               required
// //             />
// //           </div>

// //           {/* Password */}
// //           <div>
// //             <label
// //               htmlFor="password"
// //               className="block text-sm font-medium text-gray-700"
// //             >
// //               Password
// //             </label>
// //             <input
// //               type="password"
// //               name="password"
// //               value={formData.password}
// //               onChange={handleChange}
// //               placeholder="Enter your password"
// //               className="mt-1 block w-full px-3 py-2 border rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
// //               required
// //             />
// //           </div>

// //           {/* Submit Button */}
// //           <button
// //             type="submit"
// //             className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700"
// //           >
// //             Login
// //           </button>
// //         </form>

// //         {/* Footer */}
// //         <div className="text-center text-sm text-gray-600">
// //           Don’t have an account?{" "}
// //           <a href="/Register" className="text-blue-600 hover:underline">
// //             Register
// //           </a>
        
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Login;
import React, {useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

//styles
import '../styles/Register.css';

//components
import Alert from '../components/Alert';


const Login = ({alert, showAlert}) => {

  const [userLogin, setUserLogin] = useState({
    email: '',
    psw: ''
  });

let navigate = useNavigate();

  const onChangeHandler = (e)=>{
    setUserLogin({
      ...userLogin,
      [e.target.name]: e.target.value
    })
  };

  const onSubmitHandler = async (e)=>{
    try {
      e.preventDefault();
      const {data} = await axios.post('http://localhost:5000/api/user/login', userLogin);
      if(data.status){
        console.log(data);
        console.log(data.status);
        showAlert({
          type: "success",
          msg: data.status
        });
        localStorage.setItem("token", data.token);
        navigate('/landingpage');
      } else {
        showAlert({
          type: "danger",
          msg: data.error
        })
      }
    } catch (error) {
      console.log(error);


      if(localStorage.getItem("token")){
        localStorage.removeItem("token");
      }

      showAlert({
        type: "danger",
        msg: error.response.data.error
      })
    }
  }


  return (
    <>
    <div>
        <div>
          <Alert alert={alert}/>
          <form onSubmit={onSubmitHandler}>
            <div className="container">
              <p>Please fill this form to Login</p>
              <hr />

              
              <label htmlFor="email">
                <b>Email</b>
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                id="email"
                name="email"
                required
                onChange={onChangeHandler}
              />

              

              <label htmlFor="psw">
                <b>Password</b>
              </label>
              <input
                type="password"
                placeholder="Enter Password"
                id="psw"
                name="psw"
                required
                onChange={onChangeHandler}
              />


              <hr />

              <p>
                By creating an account you agree to our{" "}
                <i>
                  <a href="#">Terms & Privacy</a>
                </i>
              </p>

              <center>
                <button type="submit" className="register-btn">
                  Login
                </button>
              </center>
            </div>

            <div className="container signin">
                <p>
                    Don't have an account? <Link to='/register'>Register</Link>
                </p>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Login