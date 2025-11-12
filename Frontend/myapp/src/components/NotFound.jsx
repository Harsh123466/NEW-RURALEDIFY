import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800">
      <h1 className="text-6xl font-extrabold mb-4">404</h1>
      <p className="text-2xl mb-8">Page Not Found</p>
      <p className="text-lg text-center mb-10 max-w-md">
        Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
      </p>
      <Link 
        to="/" 
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-colors"
      >
        Go to Homepage
      </Link>
    </div>
  );
};

export default NotFound;