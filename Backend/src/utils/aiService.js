const axios = require('axios');
require('dotenv').config();

const AI_API_ENDPOINT = process.env.AI_API_ENDPOINT || 'http://localhost:5001/chat'; // Default to a local mock AI
const AI_QUIZ_GEN_ENDPOINT = process.env.AI_QUIZ_GEN_ENDPOINT || 'http://localhost:5001/generate-quiz'; // Default to a local mock AI quiz gen
const AI_API_KEY = process.env.AI_API_KEY || 'mock_ai_key';

const getAiChatResponse = async (message, userId, userName, userRole) => {
  try {
    // This is where you'd call your actual AI model API (e.g., custom LLM, OpenAI, Gemini)
    // For prototype, we can mock it or use a simple external API.
    
    // Example with a placeholder mock response:
    if (message.toLowerCase().includes('hello')) {
      return `Hello ${userName}! How can I assist you with your studies today?`;
    }
    if (message.toLowerCase().includes('what is the capital of india')) {
        return `The capital of India is New Delhi.`;
    }
    if (message.toLowerCase().includes('tell me about history')) {
        return `History is the study of past events, particularly in human affairs. It's a fascinating subject! What aspect are you interested in?`;
    }
    
    // If no specific mock, return a generic AI-like response
    // In a real scenario, this would be `axios.post(AI_API_ENDPOINT, { prompt: message, userId, userName, userRole }, { headers: { 'Authorization': `Bearer ${AI_API_KEY}` } });`
    return `"${message}" - That's an interesting query, ${userName}. As a placeholder AI, I'm currently set to give generic responses. For real-time answers, integrate your DeepGPT model here!`;
  } catch (error) {
    console.error('Error calling AI chat service:', error.message);
    return "I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again later.";
  }
};

const generateQuizWithAI = async (topic, difficulty, language) => {
  try {
    // In a real scenario, this would be an API call to your AI model
    // which is trained to generate structured quiz data.
    // Example: axios.post(AI_QUIZ_GEN_ENDPOINT, { topic, difficulty, language }, { headers: { 'Authorization': `Bearer ${AI_API_KEY}` } });
    
    // For prototype: return a mock quiz structure
    const mockQuestions = [
      {
        questionText: `What is a primary color in ${topic}?`,
        options: ['Red', 'Green', 'Blue', 'Yellow'],
        correctAnswer: 'Red',
        points: 10
      },
      {
        questionText: `Which of these is NOT a primary color for ${topic}?`,
        options: ['Yellow', 'Red', 'Blue', 'Orange'],
        correctAnswer: 'Orange',
        points: 10
      }
    ];

    return {
      title: `${topic} Quiz (${difficulty} - ${language})`,
      description: `An AI-generated quiz about ${topic} at ${difficulty} level in ${language}.`,
      category: topic,
      difficulty: difficulty,
      language: language,
      questions: mockQuestions
    };

  } catch (error) {
    console.error('Error generating quiz with AI:', error.message);
    throw new Error("Failed to generate quiz via AI.");
  }
};

module.exports = {
  getAiChatResponse,
  generateQuizWithAI
};