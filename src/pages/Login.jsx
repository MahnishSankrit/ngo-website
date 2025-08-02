import React, { useState } from "react";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login Successful!");
  };

  return (
    <section className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-100 to-yellow-100 p-8">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-lg p-10">
        <h2 className="text-3xl font-bold text-center text-teal-600 mb-8">
          Welcome Back! Please Log In.
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="text-sm font-semibold text-gray-800">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-400 focus:outline-none"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-semibold text-gray-800">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-400 focus:outline-none"
              placeholder="Enter your password"
            />
          </div>
          <div className="text-center">
            <button
              type="submit"
              className="bg-gradient-to-r from-teal-400 to-green-400 hover:from-teal-500 hover:to-green-500 text-white font-bold py-3 px-8 rounded-full transition-transform duration-300 transform hover:scale-105"
            >
              Login
            </button>
          </div>
          <div className="text-center">
            <p className="text-gray-600">
              New to My NGO?{" "}
              <a href="/signup" className="text-teal-600 font-semibold hover:underline">
                Create an account
              </a>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Login;
