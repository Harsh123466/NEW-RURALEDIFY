const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
require('dotenv').config();
const Quiz = require('./models/Quiz'); // Import Quiz model to add mock data

const app = express();

// Init Middleware
app.use(express.json({ extended: false }));
app.use(cors()); // Allow cross-origin requests

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/quizzes', require('./routes/quizzes'));
app.use('/api/deepgpt', require('./routes/deepgpt'));
app.use('/api/teacher', require('./routes/teacher'));

// --- Mock Data Insertion (for SIH Prototype) ---
const addMockData = async () => {
  try {
    const quizCount = await Quiz.countDocuments();
    if (quizCount === 0) {
      await Quiz.insertMany([
        {
          title: 'Basic Math Challenge',
          description: 'Test your fundamental arithmetic skills.',
          category: 'Math',
          difficulty: 'easy',
          language: 'English',
          questions: [
            { questionText: 'What is 7 + 3?', options: ['9', '10', '11', '12'], correctAnswer: '10', points: 10 },
            { questionText: 'What is 15 - 8?', options: ['6', '7', '8', '9'], correctAnswer: '7', points: 10 },
            { questionText: 'What is 4 * 5?', options: ['10', '15', '20', '25'], correctAnswer: '20', points: 10 }
          ],
          status: 'approved',
          createdBy: null // Assuming AI or initial admin created
        },
        {
          title: 'Introduction to Science',
          description: 'Explore basic scientific concepts.',
          category: 'Science',
          difficulty: 'medium',
          language: 'English',
          questions: [
            { questionText: 'Which planet is known as the Red Planet?', options: ['Earth', 'Mars', 'Jupiter', 'Venus'], correctAnswer: 'Mars', points: 10 },
            { questionText: 'What is the chemical symbol for water?', options: ['H2O2', 'CO2', 'H2O', 'O2'], correctAnswer: 'H2O', points: 10 }
          ],
          status: 'approved',
          createdBy: null
        },
        {
            title: 'General Knowledge India',
            description: 'Basic GK questions about India.',
            category: 'GK',
            difficulty: 'easy',
            language: 'English',
            questions: [
              { questionText: 'What is the capital of India?', options: ['Mumbai', 'Delhi', 'Bengaluru', 'New Delhi'], correctAnswer: 'New Delhi', points: 10 },
              { questionText: 'Who is known as the Father of the Indian Nation?', options: ['Jawaharlal Nehru', 'Sardar Patel', 'Mahatma Gandhi', 'Subhash Chandra Bose'], correctAnswer: 'Mahatma Gandhi', points: 10 }
            ],
            status: 'approved',
            createdBy: null
          },
        {
          title: 'Advanced Algebra (Pending)',
          description: 'A more challenging quiz awaiting teacher approval.',
          category: 'Math',
          difficulty: 'hard',
          language: 'English',
          questions: [
            { questionText: 'Solve for x: 2x + 5 = 11', options: ['x=2', 'x=3', 'x=4', 'x=6'], correctAnswer: 'x=3', points: 10 },
            { questionText: 'If y = 3x - 1, what is y when x = 4?', options: ['10', '11', '12', '13'], correctAnswer: '11', points: 10 }
          ],
          status: 'pending', // This quiz needs teacher approval
          createdBy: null // Replace with a teacher ID if you have one pre-created
        }
      ]);
      console.log('Mock quizzes successfully added to the database!');
    } else {
      console.log('Mock quizzes already exist.');
    }
  } catch (error) {
    console.error('Error adding mock quizzes:', error.message);
  }
};
// --- End Mock Data Insertion ---


// Simple root route
app.get('/', (req, res) => res.send('DeepGPT SIH Backend API Running'));

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB(); // Ensure DB is connected first
    await addMockData(); // Then, add mock data
    app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();