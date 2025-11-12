import React from 'react';
import { Link } from 'react-router-dom';
import { FaRocket, FaCalculator, FaFlask, FaPuzzlePiece, FaMemory, FaClipboardList } from 'react-icons/fa';

// This list defines the games that will appear on the hub page.
const games = [
  { id: 'gravity-sling', title: 'Gravity Sling', description: 'A fun physics-based projectile game.', icon: <FaRocket className="text-white" size={48} /> },
  { id: 'math-maze', title: 'Math Maze', description: 'Solve math problems to escape the maze.', icon: <FaCalculator className="text-white" size={48} /> },
  { id: 'math-advance', title: 'Advanced Math', description: 'Tackle complex mathematical challenges.', icon: <FaCalculator className="text-white" size={48} /> },
  { id: 'physics-advance', title: 'Advanced Physics', description: 'Explore deeper concepts in physics.', icon: <FaFlask className="text-white" size={48} /> },
  { id: 'word-scramble', title: 'Word Scramble', description: 'Unscramble the letters to form a word.', icon: <FaPuzzlePiece className="text-white" size={48} /> },
  { id: 'math-flashcards', title: 'Math Flashcards', description: 'Test your basic arithmetic speed.', icon: <FaClipboardList className="text-white" size={48} /> },
  { id: 'memory-match', title: 'Memory Match', description: 'Find the matching pairs of cards.', icon: <FaMemory className="text-white" size={48} /> },
];

const GameListPage = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Choose a Game</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {games.map((game) => (
            <Link
              key={game.id}
              to={`/game/${game.id}`}
              className="group block bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-2"
            >
              <div className={`flex items-center justify-center h-40 rounded-t-xl bg-gradient-to-r from-purple-500 to-indigo-600`}>
                {game.icon}
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors">{game.title}</h2>
                <p className="text-gray-600">{game.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GameListPage;