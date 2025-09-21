'use client';
import React from 'react';

const ContactPage = () => {
  return (
    <div className="text-center py-10">
      <img
        src="/factory-contact.jpg"
        alt="Contact Industrial World"
        className="w-mid h-100 object-cover mb-6"
      />
      <h1 className="text-4xl font-bold text-gray-800">Get In Touch</h1>
      <p className="text-gray-600 mt-4 max-w-2xl mx-auto px-4">
        We'd love to hear from you! Whether you have questions, suggestions, or want to collaborate — contact us at:  
        <br />
        <span className="font-semibold">saniashafqat49@gmail.com</span><br />
        or call <span className="font-semibold"> 0316-3949678</span><br />
        Our team is available Monday to Saturday, 9 AM to 6 PM.
      </p>
    </div>
  );
};

export default ContactPage;
