import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Brain, Moon, Sun, Phone, Menu, X, Home, Wind, Clock, Smile, Book, Sparkles } from 'lucide-react';

// Import components (we'll create these next)
import HomePage from './components/HomePage';
import BreathingExercise from './components/BreathingExercise';
import MeditationTimer from './components/MeditationTimer';
import MoodTracker from './components/MoodTracker';
import GratitudeJournal from './components/GratitudeJournal';
import AnxietyRelief from './components/AnxietyRelief';
import SleepStories from './components/SleepStories';
import EmergencyResources from './components/EmergencyResources';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Breathing', href: '/breathing', icon: Wind },
    { name: 'Meditation', href: '/meditation', icon: Brain },
    { name: 'Mood Tracker', href: '/mood', icon: Smile },
    { name: 'Gratitude', href: '/gratitude', icon: Heart },
    { name: 'Anxiety Relief', href: '/anxiety', icon: Sparkles },
    { name: 'Sleep Stories', href: '/sleep', icon: Moon },
    { name: 'Get Help', href: '/emergency', icon: Phone },
  ];

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-calm-blue via-soft-purple to-gentle-pink">
        {/* Navigation */}
        <nav className="glass sticky top-0 z-50 px-4 py-3">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-2 text-white">
              <img src="/logo.png" alt="Mindful Moments Logo" className="w-8 h-8 animate-pulse-slow" />
              <span className="text-2xl font-bold">Mindful Moments</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-6">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="flex items-center space-x-1 text-white hover:text-warm-yellow transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden mt-4 space-y-2"
              >
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center space-x-2 text-white hover:text-warm-yellow transition-colors py-2"
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/breathing" element={<BreathingExercise />} />
            <Route path="/meditation" element={<MeditationTimer />} />
            <Route path="/mood" element={<MoodTracker />} />
            <Route path="/gratitude" element={<GratitudeJournal />} />
            <Route path="/anxiety" element={<AnxietyRelief />} />
            <Route path="/sleep" element={<SleepStories />} />
            <Route path="/emergency" element={<EmergencyResources />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="glass mt-16 px-4 py-6 text-center text-white">
          <p className="text-sm opacity-80">
            💙 Your mental wellness companion. Free, private, and always here for you.
          </p>
          <p className="text-xs mt-2 opacity-60">
            Everything stays in your browser. No data collected. No account needed.
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
