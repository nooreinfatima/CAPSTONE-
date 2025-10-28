import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero / Intro */}
      <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Smarter Disaster Response for Safer Communities
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
          Connecting volunteers, donors, and response teams to reduce disaster response time and save lives.
        </p>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition">
          Get Started
        </button>
      </section>

      {/* Mission / Vision */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-8">Our Mission</h2>
        <p className="max-w-3xl mx-auto text-gray-700 text-lg">
          DisasterAI exists to streamline disaster response efforts, optimize resource allocation, and enable swift decision-making during crises. We aim to connect volunteers, donors, and response teams through a centralized, AI-powered platform to save lives and property.
        </p>
      </section>

      {/* Key Features */}
      <section className="py-16 px-6 md:px-20 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-12">Key Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">📡 Real-time Updates</h3>
            <p className="text-gray-600">Live disaster alerts and seamless coordination across all teams.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">🤝 Volunteer Hub</h3>
            <p className="text-gray-600">Manage volunteers efficiently with task assignments and progress tracking.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">📊 Smart Resource Allocation</h3>
            <p className="text-gray-600">AI-powered suggestions for faster and optimized disaster response.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">🔍 Transparency Dashboard</h3>
            <p className="text-gray-600">Track donations, resources, and tasks in real-time with full visibility.</p>
          </div>
        </div>
      </section>

      {/* Impact / Stats */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-12">Our Impact</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-blue-50 p-8 rounded-2xl shadow">
            <h3 className="text-4xl font-bold text-blue-600 mb-2">1,200+</h3>
            <p className="text-gray-700">Active Volunteers</p>
          </div>
          <div className="bg-blue-50 p-8 rounded-2xl shadow">
            <h3 className="text-4xl font-bold text-blue-600 mb-2">₹50L+</h3>
            <p className="text-gray-700">Donations Tracked</p>
          </div>
          <div className="bg-blue-50 p-8 rounded-2xl shadow">
            <h3 className="text-4xl font-bold text-blue-600 mb-2">300+</h3>
            <p className="text-gray-700">Disasters Managed</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-6 md:px-20 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-12">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-semibold text-lg mb-2">1. Disaster Report</h3>
            <p className="text-gray-600">Response team logs the disaster with all relevant details.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-semibold text-lg mb-2">2. Resource Match</h3>
            <p className="text-gray-600">AI suggests the best allocation of volunteers, equipment, and donations.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-semibold text-lg mb-2">3. Coordination</h3>
            <p className="text-gray-600">Volunteers and donors collaborate seamlessly to address needs.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="font-semibold text-lg mb-2">4. Transparency</h3>
            <p className="text-gray-600">All donations, resources, and tasks are tracked in real-time.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-6">Get Involved</h2>
        <p className="text-gray-700 max-w-2xl mx-auto mb-8">
          Join our platform as a volunteer, donor, or response team member and make a real difference during disasters.
        </p>
        <div className="flex justify-center gap-6">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition">
            Become a Volunteer
          </button>
          <button className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition">
            Donate Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
