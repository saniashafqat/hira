'use client';
import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center py-10">
      <img
        src="/factory-home.jpg"
        alt="Factory Home Banner"
        className="w-mid h-100 object-cover mb-6"
      />
      <h1 className="text-4xl font-bold text-gray-800">Smart Factories, Smarter Future</h1>
      <p className="text-gray-600 mt-4 max-w-2xl mx-auto px-4">
        The age of smart manufacturing is here. Discover how cutting-edge technologies like IoT, AI, and robotics are reshaping the factory floor — improving productivity, safety, and sustainability like never before.
      </p>
    </div>
  );
};

export default HomePage;
