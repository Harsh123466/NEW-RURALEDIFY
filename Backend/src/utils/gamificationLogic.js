const User = require('../models/User');

const awardGamification = async (userId, score, totalQuestions, quizCategory) => {
  const user = await User.findById(userId);
  if (!user) return { pointsEarned: 0, newBadge: null };

  let pointsEarned = 0;
  let newBadge = null;
  let levelUp = false;

  // 1. Points for correct answers (e.g., 10 points per correct answer)
  pointsEarned = score * 10;
  user.points += pointsEarned;

  // 2. Leveling System (e.g., every 100 points, level up)
  const previousLevel = user.level;
  user.level = Math.floor(user.points / 100) + 1;
  if (user.level > previousLevel) {
    levelUp = true;
  }

  // 3. Badges
  // Example Badge: Quiz Master (perfect score)
  if (score === totalQuestions && totalQuestions > 0 && !user.badges.includes('Quiz Master')) {
    user.badges.push('Quiz Master');
    newBadge = 'Quiz Master';
  }
  // Example Badge: Category Expert (e.g., for Math quizzes)
  if (quizCategory === 'Math' && score > 0.8 * totalQuestions && !user.badges.includes('Math Whiz')) { // 80%+ in a Math quiz
    if (!user.badges.includes('Math Whiz')) {
      user.badges.push('Math Whiz');
      newBadge = newBadge ? `${newBadge}, Math Whiz` : 'Math Whiz'; // Combine badges if multiple earned
    }
  }
  // Add more badge logic here (e.g., first quiz, 5 quizzes, specific topic)

  await user.save();
  return { pointsEarned, newBadge, levelUp, newLevel: user.level };
};

module.exports = { awardGamification };