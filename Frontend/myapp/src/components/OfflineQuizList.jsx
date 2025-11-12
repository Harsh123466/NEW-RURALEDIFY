import React, { useState, useEffect } from 'react';
import { FaWifi } from 'react-icons/fa';

const MOCK_OFFLINE_QUIZ_KEY = 'mockOfflineQuiz';
const MOCK_QUIZ_DATA = {
    id: 'offline-math-101',
    title: 'Offline Math Basics',
    description: 'Learn simple addition and subtraction.',
    category: 'Math',
    questions: [
        { id: 'q1', text: 'What is 2 + 2?', options: ['3', '4', '5'], correctAnswer: '4' },
        { id: 'q2', text: 'What is 5 - 3?', options: ['1', '2', '3'], correctAnswer: '2' },
    ]
};

const OfflineQuizList = () => {
    const [cachedQuiz, setCachedQuiz] = useState(null);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [quizResult, setQuizResult] = useState(null);

    useEffect(() => {
        // Simulate "downloading" a quiz to local storage
        if (!localStorage.getItem(MOCK_OFFLINE_QUIZ_KEY)) {
            localStorage.setItem(MOCK_OFFLINE_QUIZ_KEY, JSON.stringify(MOCK_QUIZ_DATA));
        }
        setCachedQuiz(JSON.parse(localStorage.getItem(MOCK_OFFLINE_QUIZ_KEY)));
    }, []);

    const handleOptionChange = (questionId, option) => {
        setSelectedAnswers(prev => ({ ...prev, [questionId]: option }));
    };

    const handleSubmitOfflineQuiz = () => {
        let correctCount = 0;
        MOCK_QUIZ_DATA.questions.forEach(q => {
            if (selectedAnswers[q.id] === q.correctAnswer) {
                correctCount++;
            }
        });
        const resultText = `You scored ${correctCount} out of ${MOCK_QUIZ_DATA.questions.length} offline!`;
        setQuizResult(resultText);
        alert(resultText + "\n(This result would sync to the server when you are back online.)");
    };

    if (!cachedQuiz) return <div className="flex justify-center items-center min-h-screen bg-gray-100 text-gray-500">No offline quizzes available.</div>;

    return (
        <div className="bg-gray-100 min-h-screen py-10">
            <div className="container mx-auto p-6 max-w-2xl bg-white shadow-xl rounded-xl">
                <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Offline Quizzes</h2>
                <div className="flex items-center justify-center text-blue-600 mb-6">
                    <FaWifi className="mr-2 text-2xl" />
                    <span className="font-semibold text-lg">You can complete this quiz offline!</span>
                </div>
                
                <div className="bg-blue-50 p-6 rounded-lg shadow-inner">
                    <h3 className="text-xl font-semibold mb-3">{cachedQuiz.title}</h3>
                    <p className="text-gray-600 mb-4">{cachedQuiz.description}</p>
                    
                    {cachedQuiz.questions.map((q, index) => (
                        <div key={q.id} className="mb-4">
                            <p className="font-medium text-gray-700">{index + 1}. {q.text}</p>
                            {q.options.map((option, oIndex) => (
                                <label key={oIndex} className="block ml-4 text-gray-800 mt-2">
                                    <input
                                        type="radio"
                                        name={`offline-q-${q.id}`}
                                        value={option}
                                        onChange={() => handleOptionChange(q.id, option)}
                                        className="mr-2 h-4 w-4 text-blue-600"
                                    />
                                    {option}
                                </label>
                            ))}
                        </div>
                    ))}
                    
                    <button
                        onClick={handleSubmitOfflineQuiz}
                        className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors"
                    >
                        Submit Offline Quiz
                    </button>
                    {quizResult && <p className="mt-4 text-green-700 font-semibold text-center">{quizResult}</p>}
                </div>
            </div>
        </div>
    );
};

export default OfflineQuizList;