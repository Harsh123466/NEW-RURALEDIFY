import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import StudentDashboard from './components/StudentDashboard';
import QuizPlayer from './components/QuizPlayer';
import QuizList from './components/QuizList';
import DeepGPTChat from './components/DeepGPTChat';
import TeacherDashboard from './components/TeacherDashboard';
import OfflineQuizList from './components/OfflineQuizList';
import NotFound from './components/NotFound';
import WelcomePage from './components/WelcomePage';
import GameListPage from './components/GameListPage';
import Game from './components/Game';

// Simple component for protected routes
const PrivateRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, loading, user } = useContext(AuthContext);
  if (loading) return <div className="flex justify-center items-center h-screen bg-gray-100"><div className="text-xl font-semibold">Loading...</div></div>;
  if (!isAuthenticated) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user?.role)) return <Navigate to="/unauthorized" />;
  return children;
};

// Main navigation bar
const NavBar = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  return (
    <nav className="bg-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wide">GyaanSetu</Link>
        <div className="flex items-center space-x-6">
          {isAuthenticated ? (
            <>
              <span className="text-gray-300">Welcome, {user?.name.split(' ')[0]}!</span>
              {user?.role === 'student' && (
                <>
                  <Link to="/dashboard" className="hover:text-blue-200 transition duration-300">Dashboard</Link>
                  <Link to="/quizzes" className="hover:text-blue-200 transition duration-300">Quizzes</Link>
                  <Link to="/chat" className="hover:text-blue-200 transition duration-300">AI Tutor</Link>
                </>
              )}
              {user?.role === 'teacher' && (
                <Link to="/teacher/dashboard" className="hover:text-blue-200 transition duration-300">Teacher Dashboard</Link>
              )}
              <button onClick={logout} className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-full transition duration-300">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200 transition duration-300">Login</Link>
              <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-full transition duration-300">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

// The main application component with all routes
function App() {
  return (
    <AuthProvider>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          {/* <Route path="/unauthorized" element={<div className="flex justify-center items-center h-screen bg-red-50 text-red-700 text-2xl font-bold">Access Denied!</div>} /> */}
          
          {/* Student Routes */}
          <Route path="/dashboard" element={<PrivateRoute allowedRoles={['student']}><StudentDashboard /></PrivateRoute>} />
          <Route path="/quizzes" element={<PrivateRoute allowedRoles={['student']}><QuizList /></PrivateRoute>} />
          <Route path="/quizzes/:quizId" element={<PrivateRoute allowedRoles={['student']}><QuizPlayer /></PrivateRoute>} />
          <Route path="/chat" element={<PrivateRoute allowedRoles={['student']}><DeepGPTChat /></PrivateRoute>} />
          <Route path="/game" element={<PrivateRoute allowedRoles={['student']}><GameListPage /></PrivateRoute>} />
          <Route path="/game/:gameId" element={<PrivateRoute allowedRoles={['student']}><Game /></PrivateRoute>} />
          <Route path="/offline-demo" element={<PrivateRoute allowedRoles={['student']}><OfflineQuizList /></PrivateRoute>} />

          {/* Teacher Routes */}
          <Route path="/teacher/dashboard" element={<PrivateRoute allowedRoles={['teacher']}><TeacherDashboard /></PrivateRoute>} />

          {/* Fallback for undefined routes */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;