'use client';
import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center py-10">
      <img
        src="/factory-about.jpg"
        alt="About Industrial Market"
        className="w-mid h-100 object-cover mb-6"
      />
      <h1 className="text-4xl font-bold text-gray-800">About Industrial World</h1>
      <p className="text-gray-600 mt-4 max-w-2xl mx-auto px-4">
        Industrial World is a digital platform focused on sharing insights, news, and trends about modern factories and manufacturing systems. 
        We aim to educate engineers, students, and industry leaders about automation, sustainability, and smart operations. 
        Our content is backed by experts and research, making us a trusted source in the field.
      </p>
    </div>
  );
};

export default AboutPage;
