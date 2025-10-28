// import React , { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// //import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import PrivateRoutes from "./pages/PrivateRoute";
// import About from "./pages/About";
// import LandingPage from "./pages/LandingPage";
// import Donor from "./pages/Donations";
// import RequestHelp from "./pages/RequestHelp";
// import VolunteerDashboard from "./pages/VolunteerDashboard";
// import Admin from "./pages/Admin";

// const App = () => {
//   const [alert, setAlert] = useState(null);

//   const showAlert = (alert) => {
//     setAlert(alert);
//     setTimeout(() => {
//       setAlert(null);
//     }, 5000);
//   };

//   function App() {
//     return (
//       <>
//         <Router>
//           <Routes>
//             {/* <Route path="/" element={<Home />}></Route> */}
//             <Route
//               path="/login"
//               element={<Login alert={alert} showAlert={showAlert} />}
//             ></Route>
//             <Route
//               path="/register"
//               element={<Register alert={alert} showAlert={showAlert} />}
//             ></Route>
//             <Route element={<PrivateRoutes />}></Route>
//             <Route path="/about" element={<About />} />
//             <Route path="/landingpage" element={<LandingPage />} />
//             <Route path="/donor" element={<Donor />} />
//             <Route path="/RequestHelp" element={<RequestHelp />} />
//             <Route path="/volunteer" element={<VolunteerDashboard />} />
//             <Route path="/admin" element={<Admin />} />
//           </Routes>
//         </Router>
//       </>
//     );
//   }
// };
// export default App;

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoutes from "./pages/PrivateRoute";
import About from "./pages/About";
import LandingPage from "./pages/LandingPage";
import Donor from "./pages/Donations";
import RequestHelp from "./pages/RequestHelp";
import VolunteerDashboard from "./pages/VolunteerDashboard";
import Admin from "./pages/Admin";

const App = () => {
  const [alert, setAlert] = useState(null);

  const showAlert = (alert) => {
    setAlert(alert);
    setTimeout(() => {
      setAlert(null);
    }, 5000);
  };

  return (
    <Router>
      <Routes>
        {/* <Route path="/" element={<Home />} /> */}
        <Route
          path="/"
          element={<Login alert={alert} showAlert={showAlert} />}
        />
        <Route
          path="/register"
          element={<Register alert={alert} showAlert={showAlert} />}
        />
        <Route element={<PrivateRoutes />} />
        <Route path="/about" element={<About />} />
        <Route path="/landingpage" element={<LandingPage />} />
        <Route path="/donor" element={<Donor />} />
        <Route path="/requesthelp" element={<RequestHelp />} />
        <Route path="/volunteer" element={<VolunteerDashboard />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
};

export default App;
