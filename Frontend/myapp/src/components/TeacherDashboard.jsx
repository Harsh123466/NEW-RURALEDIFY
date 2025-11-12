import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { FaUserGraduate, FaClipboardList, FaFlag } from 'react-icons/fa';

const API_URL = 'http://localhost:5000/api';

const TeacherDashboard = () => {
  const { token, user } = useContext(AuthContext);
  const [students, setStudents] = useState([]);
  const [pendingQuizzes, setPendingQuizzes] = useState([]);
  const [flaggedContent, setFlaggedContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token || user?.role !== 'teacher') {
      setError("Access denied. Please log in as a teacher.");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const headers = { 'x-auth-token': token };
        const [studentsRes, quizzesRes, flaggedRes] = await Promise.all([
          axios.get(`${API_URL}/teacher/students-progress`, { headers }),
          axios.get(`${API_URL}/teacher/quizzes/pending`, { headers }),
          axios.get(`${API_URL}/teacher/content-moderation`, { headers })
        ]);
        setStudents(studentsRes.data);
        setPendingQuizzes(quizzesRes.data);
        setFlaggedContent(flaggedRes.data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch teacher dashboard data:", err);
        setError("Failed to load dashboard. Make sure you're logged in as a teacher.");
        setLoading(false);
      }
    };
    fetchData();
  }, [token, user]);

  const handleQuizStatusUpdate = async (quizId, status) => {
    try {
      await axios.put(`${API_URL}/teacher/quizzes/${quizId}/status`, { status }, {
        headers: { 'x-auth-token': token }
      });
      setPendingQuizzes(prev => prev.filter(quiz => quiz._id !== quizId));
      alert(`Quiz ${status} successfully!`);
    } catch (err) {
      console.error("Error updating quiz status:", err);
      alert("Failed to update quiz status.");
    }
  };

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="text-xl font-semibold text-gray-700">Loading teacher dashboard...</div></div>;
  if (error) return <div className="flex justify-center items-center min-h-screen bg-red-50 text-red-700 text-xl">{error}</div>;

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Teacher Dashboard</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Student Progress Panel */}
          <div className="bg-white shadow-xl rounded-xl p-6 lg:col-span-2">
            <div className="flex items-center mb-4">
              <FaUserGraduate className="text-blue-500 text-3xl mr-3" />
              <h2 className="text-2xl font-bold text-gray-800">Student Progress</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Points</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Badges</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {students.map(student => (
                    <tr key={student._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">{student.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{student.points}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{student.level}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {student.badges.length > 0 ? student.badges.join(', ') : 'None'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Right Column Panels */}
          <div className="space-y-6">
            {/* Pending Quizzes Panel */}
            <div className="bg-white shadow-xl rounded-xl p-6">
              <div className="flex items-center mb-4">
                <FaClipboardList className="text-green-500 text-3xl mr-3" />
                <h2 className="text-2xl font-bold text-gray-800">Pending Quizzes</h2>
              </div>
              {pendingQuizzes.length === 0 ? (
                <p className="text-gray-500">No quizzes currently pending approval.</p>
              ) : (
                <ul className="divide-y divide-gray-200">
                  {pendingQuizzes.map(quiz => (
                    <li key={quiz._id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <div className="mb-2 sm:mb-0">
                        <h3 className="text-lg font-semibold">{quiz.title}</h3>
                        <p className="text-sm text-gray-600">Category: {quiz.category}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleQuizStatusUpdate(quiz._id, 'approved')}
                          className="bg-green-500 hover:bg-green-600 text-white text-sm py-2 px-4 rounded-full transition-colors"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleQuizStatusUpdate(quiz._id, 'rejected')}
                          className="bg-red-500 hover:bg-red-600 text-white text-sm py-2 px-4 rounded-full transition-colors"
                        >
                          Reject
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Content Moderation Panel */}
            <div className="bg-white shadow-xl rounded-xl p-6">
              <div className="flex items-center mb-4">
                <FaFlag className="text-yellow-500 text-3xl mr-3" />
                <h2 className="text-2xl font-bold text-gray-800">Content Moderation</h2>
              </div>
              {flaggedContent.length === 0 ? (
                <p className="text-gray-500">No content currently flagged for review.</p>
              ) : (
                <ul className="divide-y divide-gray-200">
                  {flaggedContent.map(content => (
                    <li key={content.id} className="py-4">
                      <h3 className="text-lg font-semibold">{content.type} - <span className="text-gray-600">{content.status}</span></h3>
                      <p className="text-sm text-gray-700 mt-1 italic">"{content.content}"</p>
                      <p className="text-xs text-gray-500 mt-2">Flagged by: {content.flaggedBy}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;