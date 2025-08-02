
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white text-gray-900 p-4 shadow-md fixed w-full z-10 top-0">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <img src="/vite.svg" alt="Logo" className="w-10 h-10 mr-3" />
          <Link to="/" className="font-bold text-xl text-teal-600">My NGO</Link>
        </div>
        <div className="space-x-4">
          <Link to="/" className="hover:text-teal-600 transition-colors duration-300">Home</Link>
          <Link to="/about" className="hover:text-teal-600 transition-colors duration-300">About</Link>
          <Link to="/volunteer" className="hover:text-teal-600 transition-colors duration-300">Volunteer</Link>
          <Link to="/login" className="hover:text-teal-600 transition-colors duration-300">Login</Link>
          <Link to="/signup" className="hover:text-teal-600 transition-colors duration-300">Signup</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

