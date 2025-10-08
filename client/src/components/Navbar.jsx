import React from 'react';
import { FaLink } from 'react-icons/fa';

const Navbar = () => {
  return (
    <nav className="bg-gray-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <FaLink className="text-yellow-500 text-2xl" />
            <h1 className="text-yellow-500 text-2xl font-bold">URL Shortener</h1>
          </div>
          <div className="hidden sm:block">
            <p className="text-gray-100 text-sm">Make your links shorter & trackable</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;