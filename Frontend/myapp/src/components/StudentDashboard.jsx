import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

const StudentDashboard = () => {
  const { user, token } = useContext(AuthContext);
  const [studentData, setStudentData] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudentData = async () => {
      if (!user || !token) {
        setLoading(false);
        setError("User not authenticated.");
        return;
      }
      try {
        const userRes = await axios.get(`${API_URL}/auth/me`, {
          headers: { 'x-auth-token': token }
        });
        setStudentData(userRes.data);

        const lbRes = await axios.get(`${API_URL}/quizzes/leaderboard`, {
          headers: { 'x-auth-token': token }
        });
        setLeaderboard(lbRes.data);

        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch student dashboard data:", err);
        setError("Failed to load dashboard. Please try again.");
        setLoading(false);
      }
    };

    fetchStudentData();
  }, [user, token]);

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="text-xl font-semibold text-gray-700">Loading your dashboard...</div></div>;
  if (error) return <div className="flex justify-center items-center min-h-screen bg-red-50 text-red-700 text-xl">{error}</div>;

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 text-center">
          Welcome back, {studentData?.name.split(' ')[0]}!
        </h1>
        
        {/* Core Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-white shadow-xl rounded-xl p-8 text-center border-b-4 border-blue-500">
            <h2 className="text-lg font-bold text-gray-500 uppercase tracking-wide">Total Points</h2>
            <p className="text-6xl font-extrabold text-blue-600 mt-2">{studentData?.points}</p>
          </div>
          <div className="bg-white shadow-xl rounded-xl p-8 text-center border-b-4 border-green-500">
            <h2 className="text-lg font-bold text-gray-500 uppercase tracking-wide">Current Level</h2>
            <p className="text-6xl font-extrabold text-green-600 mt-2">{studentData?.level}</p>
          </div>
          <div className="bg-white shadow-xl rounded-xl p-8 border-b-4 border-yellow-500">
            <h2 className="text-lg font-bold text-gray-500 uppercase tracking-wide text-center">Badges Earned</h2>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {studentData?.badges.length > 0 ? (
                studentData.badges.map((badge, index) => (
                  <span key={index} className="bg-yellow-100 text-yellow-800 text-sm font-semibold px-4 py-2 rounded-full shadow-inner transition-transform transform hover:scale-105">
                    {badge}
                  </span>
                ))
              ) : (
                <p className="text-gray-500 text-center">No badges yet. Keep learning!</p>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons Section */}
        <div className="flex justify-center space-x-4 mb-10">
          <Link to="/quizzes" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105">
            Start a Quiz
          </Link>
          <Link to="/chat" className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105">
            Ask DeepGPT
          </Link>
          <Link to="/game" className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105">
            Play a Game
          </Link>
        </div>

        {/* Leaderboard Section */}
        <div className="bg-white shadow-xl rounded-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Global Leaderboard</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rank</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Points</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {leaderboard.map((player, index) => (
                  <tr key={player._id} className={player._id === user._id ? 'bg-blue-50 font-bold' : 'hover:bg-gray-50 transition-colors'}>
                    <td className="px-6 py-4 whitespace-nowrap">{index + 1}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{player.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{player.points}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{player.level}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;