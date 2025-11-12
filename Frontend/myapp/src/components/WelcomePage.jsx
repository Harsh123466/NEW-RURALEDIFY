import React from 'react';

const WelcomePage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-blue-800 mb-4 animate-fadeIn">
          GyaanSetu for Rural Education
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto animate-fadeIn delay-200">
          A gamified, offline-first learning platform to bridge the digital divide and empower students in rural India.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
          {/* Card 1: Gamified Quizzes */}
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 animate-slideUp delay-400">
            <div className="flex items-center justify-center bg-green-100 rounded-full w-16 h-16 mb-4">
              <span className="text-3xl">🎮</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Gamified Quizzes</h3>
            <p className="text-gray-600">
              Interactive quizzes and challenges with points, levels, and badges to make learning fun and rewarding.
            </p>
          </div>
          
          {/* Card 2: AI Doubt Assistant */}
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 animate-slideUp delay-600">
            <div className="flex items-center justify-center bg-blue-100 rounded-full w-16 h-16 mb-4">
              <span className="text-3xl">🤖</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">AI Doubt Assistant</h3>
            <p className="text-gray-600">
              Instant, AI-powered help for students with questions in their local language, available 24/7.
            </p>
          </div>
          
          {/* Card 3: Offline-First */}
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 animate-slideUp delay-800">
            <div className="flex items-center justify-center bg-yellow-100 rounded-full w-16 h-16 mb-4">
              <span className="text-3xl">📡</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Offline-First</h3>
            <p className="text-gray-600">
              Download content once and learn without a constant internet connection, ideal for rural areas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;