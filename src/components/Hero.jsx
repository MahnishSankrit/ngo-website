

import React from 'react';

const Hero = () => {
  return (
    <section className="bg-green-600 text-white text-center py-20 px-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to HopeForAll NGO</h1>
      <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto">
        We believe in changing lives by empowering communities through education, health, and volunteer work.
      </p>
      <a href="#volunteer" className="bg-white text-green-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-200">Become a Volunteer</a>
    </section>
  );
};

export default Hero;