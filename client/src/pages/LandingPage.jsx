//  import React from "react";
// //import { jsxDEV } from "react/jsx-dev-runtime";
// import { motion } from "framer-motion";

// const fadeInUp = {
//   hidden: { opacity: 0, y: 40 },
//   visible: { opacity: 1, y: 0 },
// };

// const staggerContainer = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.2 },
//   },
// };

// const LandingPage = () => {
//   return (
//     <div className="font-sans bg-gray-50 text-gray-900">
//       {/* Navbar */}
//       <motion.nav
//         initial={{ y: -100, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.6 }}
//         className="bg-white shadow-md fixed w-full z-10"
//       >
//         <div className="container mx-auto flex justify-between items-center py-4 px-6">
//           <h1 className="text-2xl font-bold text-red-600">DisasterAI</h1>
//           <ul className="hidden md:flex space-x-8 font-medium">
//             {/* <li><a href="#problem" className="hover:text-red-600">Problem</a></li>
//             <li><a href="#solution" className="hover:text-red-600">Solution</a></li> */}
//             <li><a href="#features" className="hover:text-red-600">Features</a></li>
//             <li><a href="#components" className="hover:text-red-600">Components</a></li>
//             {/* <li><a href="#tech" className="hover:text-red-600">Tech</a></li> */}
//             <li><a href="#how" className="hover:text-red-600">How It Works</a></li>
//           </ul>
//           <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
//             Login
//           </button>
//         </div>
//       </motion.nav>

//       {/* Hero Section */}
//       <motion.section
//         initial="hidden"
//         animate="visible"
//         variants={fadeInUp}
//         transition={{ duration: 0.8 }}
//         className="bg-gradient-to-r from-red-600 to-orange-500 text-white py-32 text-center px-6"
//       >
//         <h2 className="text-4xl md:text-6xl font-bold mb-4">
//           Intelligent Disaster Response with <span className="text-yellow-300">AI</span>
//         </h2>
//         <p className="text-lg md:text-xl mb-6 max-w-3xl mx-auto">
//           A comprehensive platform that streamlines disaster response, optimizes resources, 
//           and ensures transparency to save lives and property.
//         </p>
//         <div className="flex justify-center space-x-4">
//           <button className="bg-white text-red-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
//             Get Started
//           </button>
//           <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition">
//             Donate Now
//           </button>
//         </div>
//       </motion.section>

//       {/* Problem Statement */}
//       {/* <motion.section
//         id="problem"
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="visible"
//         className="py-20 px-6 container mx-auto text-center"
//       >
//         <h3 className="text-3xl font-bold mb-6">Problem Statement</h3>
//         <p className="max-w-4xl mx-auto text-lg text-gray-700">
//           Inefficient disaster response efforts due to lack of coordination, resource mismanagement,
//           and delayed decision-making, resulting in increased response times, wasted resources, and
//           potential loss of life and property.
//         </p>
//       </motion.section> */}

//       {/* Solution */}
//       {/* <motion.section
//         id="solution"
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="visible"
//         className="bg-gray-100 py-20 px-6 text-center"
//       >
//         <h3 className="text-3xl font-bold mb-6">Our Solution</h3>
//         <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-8">
//           DisasterAI provides a centralized platform with AI-powered resource allocation, 
//           real-time updates, and transparency to improve response times, save lives, and 
//           reduce the impact of disasters.
//         </p>
//       </motion.section> */}

//       {/* Features */}
//       <motion.section
//         id="features"
//         variants={staggerContainer}
//         initial="hidden"
//         whileInView="visible"
//         className="py-20 px-6 container mx-auto"
//       >
//         <h3 className="text-3xl font-bold text-center mb-12">Key Features</h3>
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
//           {[
//             { icon: "📡", title: "Disaster Management", desc: "Create, update, and track disaster-related data." },
//             { icon: "🤝", title: "Resource Allocation", desc: "AI-driven matching of volunteers, equipment, and donations." },
//             { icon: "👨‍👩‍👦", title: "Volunteer Management", desc: "Assign tasks, track progress, and manage teams." },
//             { icon: "💳", title: "Donation Tracking", desc: "Track, receipt, and visualize donations in real-time." },
//           ].map((f, i) => (
//             <motion.div
//               key={i}
//               variants={fadeInUp}
//               className="p-6 bg-white rounded-2xl shadow-lg text-center hover:shadow-2xl transition"
//             >
//               <span className="text-5xl">{f.icon}</span>
//               <h4 className="text-xl font-semibold mt-3">{f.title}</h4>
//               <p>{f.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </motion.section>

//       {/* Components */}
//       <motion.section
//         id="components"
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="visible"
//         className="bg-gray-100 py-20 px-6"
//       >
//         <h3 className="text-3xl font-bold text-center mb-12">Platform Components</h3>
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
//           {[
//             "Volunteer Dashboard",
//             "Donor Dashboard",
//             "Response Team Dashboard",
//             "Disaster Map",
//             "Resource Allocation",
//             "Donation Tracking",
//           ].map((c, i) => (
//             <div key={i} className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
//               <h4 className="font-semibold">{c}</h4>
//             </div>
//           ))}
//         </div>
//       </motion.section>

//       {/* Tech Stack */}
//       {/* <motion.section
//         id="tech"
//         variants={fadeInUp}
//         initial="hidden"
//         whileInView="visible"
//         className="py-20 px-6 container mx-auto text-center"
//       >
//         <h3 className="text-3xl font-bold mb-6">Technologies Used</h3>
//         <p className="max-w-2xl mx-auto text-lg text-gray-700 mb-8">
//           React.js (Frontend), Node.js (Backend), Machine Learning for resource allocation, 
//           Google Maps API, AWS/Google Cloud APIs, Redux, Material UI.
//         </p>
//       </motion.section> */}

//       {/* How It Works */}
//       <motion.section
//         id="how"
//         variants={staggerContainer}
//         initial="hidden"
//         whileInView="visible"
//         className="bg-gray-100 py-20 px-6"
//       >
//         <h3 className="text-3xl font-bold text-center mb-12">How It Works</h3>
//         <div className="grid md:grid-cols-4 gap-8 text-center">
//           {[
//             { step: "1. Disaster Report", desc: "Teams create/update disaster reports." },
//             { step: "2. AI Allocation", desc: "AI suggests optimal resource distribution." },
//             { step: "3. Coordination", desc: "Volunteers, NGOs, and donors collaborate." },
//             { step: "4. Transparency", desc: "Real-time updates & donation tracking." },
//           ].map((s, i) => (
//             <motion.div
//               key={i}
//               variants={fadeInUp}
//               className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transition"
//             >
//               <h4 className="font-semibold mb-2">{s.step}</h4>
//               <p>{s.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </motion.section>

//       {/* Footer */}
//       <motion.footer
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 0.8 }}
//         className="bg-gray-900 text-white py-10"
//       >
//         <div className="container mx-auto grid md:grid-cols-3 gap-8 text-center md:text-left">
//           <div>
//             <h4 className="text-xl font-semibold mb-3">DisasterAI</h4>
//             <p>AI-powered platform for smarter, faster, and transparent disaster response.</p>
//           </div>
//           <div>
//             <h4 className="text-xl font-semibold mb-3">Quick Links</h4>
//             <ul className="space-y-2">
//               {/* <li><a href="#problem" className="hover:underline">Problem</a></li>
//               <li><a href="#solution" className="hover:underline">Solution</a></li> */}
//               <li><a href="#features" className="hover:underline">Features</a></li>
//               {/* <li><a href="#tech" className="hover:underline">Technologies</a></li> */}
//             </ul>
//           </div>
//           <div>
//             <h4 className="text-xl font-semibold mb-3">Contact</h4>
//             <p>Email: support@disasterai.org</p>
//             <p>Phone: +91-9745612365</p>
//             <p>Address: Hyderabad, India</p>
//           </div>
//         </div>
//         <div className="text-center mt-8 border-t border-gray-700 pt-4">
//           <p>© 2025 DisasterAI | All Rights Reserved</p>
//         </div>
//       </motion.footer>
//     </div>
//   );
// };

// export default LandingPage;

// import React from "react";

// const LandingPage = () => {
//   return (
//     <div className="min-h-screen flex flex-col bg-gray-50">
//       {/* Navbar */}
//       <header className="bg-white shadow-md fixed w-full top-0 z-50">
//         <div className="container mx-auto px-6 py-4 flex justify-between items-center">
//           <h1 className="text-2xl font-bold text-blue-600">DisasterAI</h1>
//           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
//             Login
//           </button>
//         </div>
//       </header>

//       {/* Hero Section */}
//       <section className="flex flex-col items-center justify-center text-center flex-grow px-6 pt-32 pb-20 bg-gradient-to-r from-blue-50 to-blue-100">
//         <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
//           Smarter Disaster Response with DisasterAI
//         </h2>
//         <p className="text-lg text-gray-600 max-w-2xl mb-8">
//           A centralized hub for volunteers, donors, and response teams with
//           real-time updates, transparency, and AI-powered resource allocation.
//         </p>
//         <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
//           Get Started
//         </button>
//       </section>

//       {/* Features */}
//       <section className="container mx-auto px-6 py-16">
//         <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
//           Key Features
//         </h3>
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//           <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
//             <h4 className="text-xl font-semibold mb-2">📡 Real-time Updates</h4>
//             <p className="text-gray-600">
//               Live disaster alerts and coordination across all teams.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
//             <h4 className="text-xl font-semibold mb-2">🤝 Volunteer Hub</h4>
//             <p className="text-gray-600">
//               Assign and track volunteers efficiently with progress reports.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
//             <h4 className="text-xl font-semibold mb-2">📊 Smart Allocation</h4>
//             <p className="text-gray-600">
//               AI-powered distribution of resources for faster response.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
//             <h4 className="text-xl font-semibold mb-2">🔍 Transparency</h4>
//             <p className="text-gray-600">
//               Track donations and resources in real-time with full visibility.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* How It Works */}
//       <section className="bg-gray-100 py-16 px-6">
//         <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
//           How It Works
//         </h3>
//         <div className="grid md:grid-cols-4 gap-8 text-center">
//           <div className="p-6 bg-white rounded-2xl shadow">
//             <h4 className="font-semibold text-lg mb-2">1. Disaster Report</h4>
//             <p className="text-gray-600">
//               Response team logs the disaster with details.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow">
//             <h4 className="font-semibold text-lg mb-2">2. Resource Match</h4>
//             <p className="text-gray-600">
//               AI suggests best allocation of volunteers, equipment & donations.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow">
//             <h4 className="font-semibold text-lg mb-2">3. Coordination</h4>
//             <p className="text-gray-600">
//               Volunteers & donors work together seamlessly.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow">
//             <h4 className="font-semibold text-lg mb-2">4. Transparency</h4>
//             <p className="text-gray-600">
//               Track all donations, tasks, and progress live.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Dashboard & Stats */}
//       <section className="container mx-auto px-6 py-16">
//         <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
//           Platform Insights
//         </h3>
//         <div className="grid md:grid-cols-3 gap-8 text-center">
//           <div className="bg-blue-50 p-8 rounded-2xl shadow">
//             <h4 className="text-4xl font-bold text-blue-600">1,200+</h4>
//             <p className="text-gray-700 mt-2">Active Volunteers</p>
//           </div>
//           <div className="bg-blue-50 p-8 rounded-2xl shadow">
//             <h4 className="text-4xl font-bold text-blue-600">₹50L+</h4>
//             <p className="text-gray-700 mt-2">Donations Tracked</p>
//           </div>
//           <div className="bg-blue-50 p-8 rounded-2xl shadow">
//             <h4 className="text-4xl font-bold text-blue-600">300+</h4>
//             <p className="text-gray-700 mt-2">Disasters Managed</p>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white py-8">
//         <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
//           <div>
//             <h4 className="font-bold text-lg mb-3">DisasterAI</h4>
//             <p className="text-gray-400 text-sm">
//               AI-powered disaster management platform for faster response and
//               better coordination.
//             </p>
//           </div>
//           <div>
//             <h4 className="font-bold text-lg mb-3">Quick Links</h4>
//             <ul className="space-y-2 text-gray-400 text-sm">
//               <li>About</li>
//               <li>Dashboard</li>
//               <li>Donations</li>
//               <li>Features</li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="font-bold text-lg mb-3">Contact</h4>
//             <p className="text-gray-400 text-sm">Email: support@disasterai.org</p>
//             <p className="text-gray-400 text-sm">Phone: +91 98765 43210</p>
//           </div>
//         </div>
//         <div className="text-center text-gray-500 text-sm mt-6">
//           © 2025 DisasterAI. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;

// import React from "react";

// const LandingPage = () => {
//   return (
//     <div className="bg-gray-50 text-gray-900">
//       {/* Navbar */}
//       <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-md fixed w-full top-0 z-50">
//         <h1 className="text-2xl font-bold text-blue-600">DisasterAI</h1>
//         <div className="space-x-6">
//           <a href="#about" className="hover:text-blue-600 font-medium">About</a>
//           <a href="#dashboard" className="hover:text-blue-600 font-medium">Dashboard</a>
//           <a href="#donations" className="hover:text-blue-600 font-medium">Donations</a>
//           <a href="#features" className="hover:text-blue-600 font-medium">Features</a>
//         </div>
//         <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
//           Login
//         </button>
//       </nav>

//       {/* Hero Section */}
//       <section className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6">
//         <h2 className="text-4xl md:text-5xl font-bold mb-4">Faster, Smarter, Safer Disaster Response</h2>
//         <p className="text-lg md:text-xl max-w-2xl">
//           DisasterAI is an intelligent disaster response platform that streamlines communication,
//           optimizes resource allocation, and ensures faster, life-saving decisions.
//         </p>
//         <button className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-xl font-medium hover:bg-gray-200">
//           Get Started
//         </button>
//       </section>

//       {/* About Section */}
//       <section id="about" className="py-20 px-6 md:px-20 bg-gray-100 text-center">
//         <h3 className="text-3xl font-bold text-blue-600 mb-4">About Us</h3>
//         <p className="max-w-3xl mx-auto text-lg text-gray-700">
//           Inefficient disaster response efforts often lead to wasted resources and loss of lives.
//           DisasterAI solves this by providing a centralized hub for coordination, real-time updates,
//           and transparent resource management to make disaster response more effective.
//         </p>
//       </section>

//       {/* Features Section */}
//       <section id="features" className="py-20 px-6 md:px-20 text-center">
//         <h3 className="text-3xl font-bold text-blue-600 mb-8">Features</h3>
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//           <div className="bg-white shadow-lg p-6 rounded-xl">
//             <h4 className="font-semibold text-xl mb-2">📡 Real-time Updates</h4>
//             <p>Stay updated with live disaster alerts and coordination tools.</p>
//           </div>
//           <div className="bg-white shadow-lg p-6 rounded-xl">
//             <h4 className="font-semibold text-xl mb-2">🤝 Volunteer & Donor Hub</h4>
//             <p>Connects helpers with those in need quickly and efficiently.</p>
//           </div>
//           <div className="bg-white shadow-lg p-6 rounded-xl">
//             <h4 className="font-semibold text-xl mb-2">📊 AI Resource Allocation</h4>
//             <p>Optimized distribution of resources using AI-powered insights.</p>
//           </div>
//           <div className="bg-white shadow-lg p-6 rounded-xl">
//             <h4 className="font-semibold text-xl mb-2">🔍 Transparency Dashboard</h4>
//             <p>Track donations and resource usage in real-time.</p>
//           </div>
//         </div>
//       </section>

//       {/* Dashboard Section */}
//       <section id="dashboard" className="py-20 px-6 md:px-20 bg-gray-100 text-center">
//         <h3 className="text-3xl font-bold text-blue-600 mb-4">Dashboard</h3>
//         <p className="max-w-3xl mx-auto text-lg text-gray-700">
//           Our dashboard provides disaster response teams, volunteers, and donors with real-time insights,
//           ensuring quick decision-making and accountability in resource usage.
//         </p>
//       </section>

//       {/* Donations Section */}
//       <section id="donations" className="py-20 px-6 md:px-20 text-center">
//         <h3 className="text-3xl font-bold text-blue-600 mb-4">Donations</h3>
//         <p className="max-w-3xl mx-auto text-lg text-gray-700">
//           Every donation counts. DisasterAI ensures your contributions are tracked, transparent, 
//           and reach the right people at the right time.
//         </p>
//         <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700">
//           Donate Now
//         </button>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white text-center py-6 mt-10">
//         <p>© {new Date().getFullYear()} DisasterAI. All Rights Reserved.</p>
//         <div className="mt-2 space-x-4">
//           <a href="#about" className="hover:text-blue-400">About</a>
//           <a href="#dashboard" className="hover:text-blue-400">Dashboard</a>
//           <a href="#donations" className="hover:text-blue-400">Donations</a>
//           <a href="#features" className="hover:text-blue-400">Features</a>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;
// import React from "react";

// const LandingPage = () => {
//   return (
//     <div className="min-h-screen flex flex-col bg-gray-50">
//       {/* Navbar */}
//       <header className="bg-white shadow-md fixed w-full top-0 z-50">
//         <div className="container mx-auto px-6 py-4 flex justify-between items-center">
//           {/* Logo */}
//           <h1 className="text-2xl font-bold text-blue-600">DisasterAI</h1>

//           {/* Navbar Links */}
//           <nav className="hidden md:flex space-x-6">
//             <a href="#about" className="text-gray-700 hover:text-blue-600 transition">
//               About
//             </a>
//             <a href="#dashboard" className="text-gray-700 hover:text-blue-600 transition">
//               Dashboard
//             </a>
//             <a href="#donations" className="text-gray-700 hover:text-blue-600 transition">
//               Donations
//             </a>
//             <a href="#features" className="text-gray-700 hover:text-blue-600 transition">
//               Features
//             </a>
//           </nav>

//           {/* Login Button */}
//           <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
//             Login
//           </button>
//         </div>
//       </header>

//       {/* Hero Section */}
//       <section className="flex flex-col items-center justify-center text-center flex-grow px-6 pt-32 pb-20 bg-gradient-to-r from-blue-50 to-blue-100">
//         <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
//           Smarter Disaster Response with DisasterAI
//         </h2>
//         <p className="text-lg text-gray-600 max-w-2xl mb-8">
//           A centralized hub for volunteers, donors, and response teams with
//           real-time updates, transparency, and AI-powered resource allocation.
//         </p>
//         <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
//           Get Started
//         </button>
//       </section>

//       {/* About Section */}
//       <section id="about" className="container mx-auto px-6 py-16">
//         <h3 className="text-3xl font-bold text-center mb-8 text-gray-800">
//           About Us
//         </h3>
//         <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center">
//           Inefficient disaster response leads to wasted resources and loss of lives. 
//           DisasterAI solves this by providing a centralized hub for coordination, 
//           real-time updates, and transparent resource management for faster, 
//           smarter, and safer response efforts.
//         </p>
//       </section>

//       {/* Features Section */}
//       <section id="features" className="container mx-auto px-6 py-16">
//         <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
//           Key Features
//         </h3>
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//           <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
//             <h4 className="text-xl font-semibold mb-2">📡 Real-time Updates</h4>
//             <p className="text-gray-600">
//               Live disaster alerts and coordination across all teams.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
//             <h4 className="text-xl font-semibold mb-2">🤝 Volunteer Hub</h4>
//             <p className="text-gray-600">
//               Assign and track volunteers efficiently with progress reports.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
//             <h4 className="text-xl font-semibold mb-2">📊 Smart Allocation</h4>
//             <p className="text-gray-600">
//               AI-powered distribution of resources for faster response.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
//             <h4 className="text-xl font-semibold mb-2">🔍 Transparency</h4>
//             <p className="text-gray-600">
//               Track donations and resources in real-time with full visibility.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* How It Works */}
//       <section className="bg-gray-100 py-16 px-6">
//         <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
//           How It Works
//         </h3>
//         <div className="grid md:grid-cols-4 gap-8 text-center">
//           <div className="p-6 bg-white rounded-2xl shadow">
//             <h4 className="font-semibold text-lg mb-2">1. Disaster Report</h4>
//             <p className="text-gray-600">
//               Response team logs the disaster with details.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow">
//             <h4 className="font-semibold text-lg mb-2">2. Resource Match</h4>
//             <p className="text-gray-600">
//               AI suggests best allocation of volunteers, equipment & donations.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow">
//             <h4 className="font-semibold text-lg mb-2">3. Coordination</h4>
//             <p className="text-gray-600">
//               Volunteers & donors work together seamlessly.
//             </p>
//           </div>
//           <div className="p-6 bg-white rounded-2xl shadow">
//             <h4 className="font-semibold text-lg mb-2">4. Transparency</h4>
//             <p className="text-gray-600">
//               Track all donations, tasks, and progress live.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Dashboard Section */}
//       <section id="dashboard" className="container mx-auto px-6 py-16">
//         <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
//           Platform Insights
//         </h3>
//         <div className="grid md:grid-cols-3 gap-8 text-center">
//           <div className="bg-blue-50 p-8 rounded-2xl shadow">
//             <h4 className="text-4xl font-bold text-blue-600">1,200+</h4>
//             <p className="text-gray-700 mt-2">Active Volunteers</p>
//           </div>
//           <div className="bg-blue-50 p-8 rounded-2xl shadow">
//             <h4 className="text-4xl font-bold text-blue-600">₹50L+</h4>
//             <p className="text-gray-700 mt-2">Donations Tracked</p>
//           </div>
//           <div className="bg-blue-50 p-8 rounded-2xl shadow">
//             <h4 className="text-4xl font-bold text-blue-600">300+</h4>
//             <p className="text-gray-700 mt-2">Disasters Managed</p>
//           </div>
//         </div>
//       </section>
//       <section id="requester" className="bg-gray-100 py-16 px-6 text-center">
//         <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
//           Ready to Make a Different?
//         </h3>
//         <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center">Join thousands of volunteers, donors, and requester working together to create more efficient and effective disaster response efforts.</p>
//         <div className="grid md:grid-cols-3 gap-8 text-center">
//           <div className="bg-blue-50 p-8 rounded-2xl shadow">
//             <h4 className="text-4xl font-bold text-black-600">Requester</h4>
//             <p className="text-gray-700 mt-2">Requesters share needs, and the platform connects them to support
//             </p>
//               <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition">Request  Now</button>
//           </div>
//           <div className="bg-blue-50 p-8 rounded-2xl shadow">
//             <h4 className="text-4xl font-bold text-black-600">Donor </h4>
//             <p className="text-gray-700 mt-2">Donors give resources tracked with full transparency.
//             </p>
//               <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition">Become a Donor</button>
//           </div>
//           <div className="bg-blue-50 p-8 rounded-2xl shadow">
//             <h4 className="text-4xl font-bold text-black-600">Volunteer</h4>
//             <p className="text-gray-700 mt-2">Volunteers offer skills and get tasks matched to them
//             </p>
//               <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition">Become a Volunteer</button>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white py-8">
//         <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
//           <div>
//             <h4 className="font-bold text-lg mb-3">DisasterAI</h4>
//             <p className="text-gray-400 text-sm">
//               AI-powered disaster management platform for faster response and
//               better coordination.
//             </p>
//           </div>
//           <div>
//             <h4 className="font-bold text-lg mb-3">Quick Links</h4>
//             <ul className="space-y-2 text-gray-400 text-sm">
//               <li><a href="#about" className="hover:text-blue-400">About</a></li>
//               <li><a href="#dashboard" className="hover:text-blue-400">Dashboard</a></li>
//               <li><a href="#donations" className="hover:text-blue-400">Donations</a></li>
//               <li><a href="#features" className="hover:text-blue-400">Features</a></li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="font-bold text-lg mb-3">Contact</h4>
//             <p className="text-gray-400 text-sm">Email: support@disasterai.org</p>
//             <p className="text-gray-400 text-sm">Phone: +91 98765 43210</p>
//           </div>
//         </div>
//         <div className="text-center text-gray-500 text-sm mt-6">
//           © 2025 DisasterAI. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;
import React from "react";
import "../styles/LandingPages.css"
import { useNavigate } from "react-router-dom";


const LandingPage = () => {
  const navigate=useNavigate()
  // const goToDonation = () => {
  //   navigate("/donate"); // ✅ Directs to donation page
  // };
  return (
    <div className="landing-page">
      {/* Navbar */}
      <header className="navbar">
        {/* <div className="container nav-container"> */}
          <h1 className="logo">DisasterAI</h1>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#dashboard">Dashboard</a>
            <a href="#donations">Donations</a>
            <a href="#features">Features</a>
          </nav>
          <button className="btn primary"onClick={()=>{navigate("/")}}>Login</button>
        {/* </div> */}
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h2>Smarter Disaster Response with DisasterAI</h2>
        <p>
          A centralized hub for volunteers, donors, and response teams with
          real-time updates, transparency, and AI-powered resource allocation.
        </p>
        <button className="btn large primary" onClick={()=>{navigate("/register")}}>Get Started</button>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h3>About Us</h3>
        <p>
          Inefficient disaster response leads to wasted resources and loss of lives.
          DisasterAI solves this by providing a centralized hub for coordination,
          real-time updates, and transparent resource management for faster,
          smarter, and safer response efforts.
        </p>
      </section>

      {/* Features Section */}
      <section id="features" className="section features">
        <h3>Key Features</h3>
        <div className="grid">
          <div className="card">
            <h4>📡 Real-time Updates</h4>
            <p>Live disaster alerts and coordination across all teams.</p>
          </div>
          <div className="card">
            <h4>🤝 Volunteer Hub</h4>
            <p>Assign and track volunteers efficiently with progress reports.</p>
          </div>
          <div className="card">
            <h4>📊 Smart Allocation</h4>
            <p>AI-powered distribution of resources for faster response.</p>
          </div>
          <div className="card">
            <h4>🔍 Transparency</h4>
            <p>Track donations and resources in real-time with full visibility.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section alt">
        <h3>How It Works</h3>
        <div className="grid four">
          <div className="card">
            <h4>1. Disaster Report</h4>
            <p>Response team logs the disaster with details.</p>
          </div>
          <div className="card">
            <h4>2. Resource Match</h4>
            <p>AI suggests best allocation of volunteers, equipment & donations.</p>
          </div>
          <div className="card">
            <h4>3. Coordination</h4>
            <p>Volunteers & donors work together seamlessly.</p>
          </div>
          <div className="card">
            <h4>4. Transparency</h4>
            <p>Track all donations, tasks, and progress live.</p>
          </div>
        </div>
      </section>

      {/* Dashboard Section */}
      <section id="dashboard" className="section">
        <h3>Platform Insights</h3>
        <div className="grid three stats">
          <div className="stat-card">
            <h4>1,200+</h4>
            <p>Active Volunteers</p>
          </div>
          <div className="stat-card">
            <h4>₹50L+</h4>
            <p>Donations Tracked</p>
          </div>
          <div className="stat-card">
            <h4>300+</h4>
            <p>Disasters Managed</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="requester" className="section alt cta">
        <h3>Ready to Make a Difference?</h3>
        <p>
          Join thousands of volunteers, donors, and requesters working together
          to create more efficient and effective disaster response efforts.
        </p>
        <div className="grid three">
          <div className="cta-card">
            <h4>Requester</h4>
            <p>Requesters share needs, and the platform connects them to support.</p>
            <button className="btn primary" onClick={()=>{navigate("/RequestHelp")}}>Request Now</button>
          </div>
          <div className="cta-card">
            <h4>Donor</h4>
            <p>Donors give resources tracked with full transparency.</p>
            <button className="btn primary"onClick={()=>{navigate("/donor")}}>Become a Donor</button>
          </div>
          <div className="cta-card">
            <h4>Volunteer</h4>
            <p>Volunteers offer skills and get tasks matched to them.</p>
            <button className="btn primary"onClick={()=>{navigate("/volunteer")}}>Become a Volunteer</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        
        <div>
            <h4>DisasterAI</h4>
            <p>
              AI-powered disaster management platform for faster response and
              better coordination.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#dashboard">Dashboard</a></li>
              <li><a href="#donations">Donations</a></li>
              <li><a href="#features">Features</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <p>Email: support@disasterai.org</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        
        <div className="copyright">
          © 2025 DisasterAI. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
