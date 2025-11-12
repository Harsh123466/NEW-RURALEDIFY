import React from 'react';
import { useParams } from 'react-router-dom';

const gameDetails = {
  'gravity-sling': { title: 'Physics Fun: Gravity Sling', file: 'gravity-sling-game.html' },
  'math-maze': { title: 'Math maze Challenge', file: 'math-game.html' },
  'math-advance': { title: 'Math advanced', file: 'math-advance-game.html' },
  'physics-advance': { title: 'Physics advanced', file: 'physics-adavance-game.html' },
  'word-scramble': { title: 'Word Scramble', file: 'word-scramble-game.html' },
  'math-flashcards': { title: 'Math Flashcards', file: 'math-flashcards-game.html' },
  'memory-match': { title: 'Memory Match', file: 'memory-match-game.html' },
};

const Game = () => {
  const { gameId } = useParams();
  const game = gameDetails[gameId] || { title: 'Game Not Found', file: null };

  return (
    <div className="bg-gray-200 min-h-screen p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-7xl mx-auto">
        <div className="bg-white p-4 sm:p-6 rounded-t-xl shadow-lg">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
            {game.title}
          </h1>
        </div>
        {game.file ? (
          <div className="w-full bg-white shadow-2xl rounded-b-xl overflow-hidden" style={{ height: '700px' }}>
            <iframe
              src={`/${game.file}`}
              title={game.title}
              className="w-full h-full"
              style={{ border: 'none' }}
            />
          </div>
        ) : (
          <div className="w-full bg-white shadow-2xl rounded-b-xl overflow-hidden p-10 text-center text-red-500 font-semibold">
            This game could not be found.
          </div>
        )}
      </div>
    </div>
  );
};

export default Game;
