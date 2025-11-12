import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

const QuizList = () => {
  const { token } = useContext(AuthContext);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axios.get(`${API_URL}/quizzes/approved`, {
          headers: { 'x-auth-token': token }
        });
        setQuizzes(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching quizzes:", err);
        setError("Failed to load quizzes. Please try again.");
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, [token]);

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="text-xl font-semibold text-gray-700">Loading quizzes...</div></div>;
  if (error) return <div className="flex justify-center items-center min-h-screen bg-red-50 text-red-700 text-xl">{error}</div>;

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Available Quizzes</h1>
        {quizzes.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">No quizzes available yet. Check back later!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map(quiz => (
              <div key={quiz._id} className="bg-white shadow-xl rounded-lg p-6 border-l-4 border-blue-500 hover:shadow-2xl transition-shadow duration-300">
                <h2 className="text-2xl font-semibold mb-2 text-gray-800">{quiz.title}</h2>
                <p className="text-gray-600 mb-4">Category: <span className="font-medium text-blue-700">{quiz.category}</span></p>
                <Link 
                  to={`/quizzes/${quiz._id}`} 
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full transition-colors duration-300"
                >
                  Start Quiz
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizList;