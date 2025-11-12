import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api';

const QuizPlayer = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { token, setUser } = useContext(AuthContext);
  const [quiz, setQuiz] = useState(null);
  const [currentAnswers, setCurrentAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`${API_URL}/quizzes/${quizId}`, {
          headers: { 'x-auth-token': token }
        });
        setQuiz(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching quiz:", err);
        setError("Failed to load quiz.");
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [quizId, token]);

  const handleOptionChange = (questionId, option) => {
    setCurrentAnswers(prev => ({
      ...prev,
      [questionId]: option
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const answersToSend = quiz.questions.map(q => ({
        questionId: q._id,
        chosenAnswer: currentAnswers[q._id] || ''
      }));

      const res = await axios.post(`${API_URL}/quizzes/submit/${quizId}`, { answers: answersToSend }, {
        headers: { 'x-auth-token': token }
      });
      setFeedback(res.data);
      alert(`Quiz Submitted! Score: ${res.data.score}/${res.data.totalQuestions}. Points Earned: ${res.data.pointsEarned}`);
      if (res.data.newBadge) {
        alert(`Congratulations! You earned a new badge: ${res.data.newBadge}!`);
      }
      
      // Update the user context with new points/badges
      const userRes = await axios.get(`${API_URL}/auth/me`, { headers: { 'x-auth-token': token } });
      setUser(userRes.data);
      
      navigate('/dashboard');
    } catch (err) {
      console.error("Error submitting quiz:", err);
      setError("Error submitting quiz.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex justify-center items-center min-h-screen"><div className="text-xl font-semibold text-gray-700">Loading quiz...</div></div>;
  if (error) return <div className="flex justify-center items-center min-h-screen bg-red-50 text-red-700 text-xl">{error}</div>;
  if (!quiz) return <div className="flex justify-center items-center min-h-screen bg-gray-100 text-gray-500">Quiz not found.</div>;

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{quiz.title}</h1>
        <p className="text-lg text-gray-600 mb-8">{quiz.description}</p>
        
        {quiz.questions.map((q, qIndex) => (
          <div key={q._id} className="bg-white shadow-lg rounded-lg p-6 mb-6 border-t-4 border-purple-500">
            <p className="font-semibold text-lg text-gray-700 mb-3">
              {qIndex + 1}. {q.questionText}
            </p>
            <div className="space-y-2">
              {q.options.map((option, oIndex) => (
                <label key={oIndex} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                  <input
                    type="radio"
                    name={`question-${q._id}`}
                    value={option}
                    checked={currentAnswers[q._id] === option}
                    onChange={() => handleOptionChange(q._id, option)}
                    className="form-radio text-blue-600 h-5 w-5"
                  />
                  <span className="text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
        
        <div className="text-center mt-8">
          <button
            onClick={handleSubmit}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-10 rounded-full shadow-lg transition duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Quiz'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizPlayer;