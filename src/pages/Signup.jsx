import React, { useState } from "react";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Account created!");
  };

  return (
    <section className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-100 p-8">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-lg p-10">
        <h2 className="text-3xl font-bold text-center text-green-600 mb-8">Join Our Mission</h2>
        <p className="text-center text-gray-600 mb-8">Create your account and become part of positive change</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="text-sm font-semibold text-gray-800">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-400 focus:outline-none"
              placeholder="Enter your full name"
            />
          </div>
          
          <div>
            <label htmlFor="email" className="text-sm font-semibold text-gray-800">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-400 focus:outline-none"
              placeholder="Enter your email address"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="text-sm font-semibold text-gray-800">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-400 focus:outline-none"
              placeholder="Create a secure password"
            />
          </div>
          
          <div className="text-center">
            <button
              type="submit"
              className="bg-gradient-to-r from-green-400 to-teal-400 hover:from-green-500 hover:to-teal-500 text-white font-bold py-3 px-8 rounded-full transition-transform duration-300 transform hover:scale-105"
            >
              Create Account
            </button>
          </div>
          
          <div className="text-center">
            <p className="text-gray-600">
              Already have an account? <a href="/login" className="text-green-600 font-semibold hover:underline">Sign in here</a>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Signup;
