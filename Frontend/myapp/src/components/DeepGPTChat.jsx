import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API_URL = 'http://localhost:5000/api';

const DeepGPTChat = () => {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const { token } = useContext(AuthContext);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const newMessage = { sender: 'user', text: message };
    setChatHistory(prev => [...prev, newMessage]);
    setMessage('');
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/deepgpt/chat`, { message }, {
        headers: { 'x-auth-token': token }
      });
      setChatHistory(prev => [...prev, { sender: 'ai', text: res.data.response }]);
    } catch (err) {
      console.error("Error with AI chat:", err);
      setChatHistory(prev => [...prev, { sender: 'ai', text: "Sorry, I'm having trouble responding right now. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      sendMessage();
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="container mx-auto p-4 max-w-3xl bg-white shadow-xl rounded-2xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Your Personal AI Tutor</h1>
        
        <div className="chat-window h-[60vh] overflow-y-auto border border-gray-200 p-4 rounded-xl mb-4 bg-gray-50 shadow-inner flex flex-col-reverse">
          {loading && (
            <div className="flex justify-center items-center mb-2">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
            </div>
          )}
          {chatHistory.slice().reverse().map((msg, index) => (
            <div key={index} className={`my-2 flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-4 rounded-xl max-w-[75%] ${msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-300 text-gray-900 rounded-bl-none'}`}>
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-grow border border-gray-300 rounded-l-lg p-4 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ask a question in your local language..."
            disabled={loading}
          />
          <button
            onClick={sendMessage}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-r-lg transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeepGPTChat;