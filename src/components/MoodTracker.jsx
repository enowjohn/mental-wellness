import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Smile, Frown, Meh, Heart, TrendingUp, Calendar, BarChart3, Plus, X } from 'lucide-react';

const moodEmojis = [
  { emoji: '😊', label: 'Happy', color: 'from-yellow-400 to-orange-400' },
  { emoji: '😌', label: 'Calm', color: 'from-green-400 to-teal-400' },
  { emoji: '😐', label: 'Neutral', color: 'from-gray-400 to-gray-500' },
  { emoji: '😔', label: 'Sad', color: 'from-blue-400 to-indigo-400' },
  { emoji: '😰', label: 'Anxious', color: 'from-purple-400 to-pink-400' },
  { emoji: '😡', label: 'Angry', color: 'from-red-400 to-orange-500' },
  { emoji: '😴', label: 'Tired', color: 'from-indigo-400 to-purple-400' },
  { emoji: '🤗', label: 'Grateful', color: 'from-pink-400 to-rose-400' }
];

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodNote, setMoodNote] = useState('');
  const [moodHistory, setMoodHistory] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentView, setCurrentView] = useState('today'); // 'today', 'week', 'month'

  useEffect(() => {
    // Load mood history from localStorage
    const savedHistory = localStorage.getItem('moodHistory');
    if (savedHistory) {
      setMoodHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    // Save mood history to localStorage whenever it changes
    localStorage.setItem('moodHistory', JSON.stringify(moodHistory));
  }, [moodHistory]);

  const saveMoodEntry = () => {
    if (!selectedMood) return;

    const newEntry = {
      id: Date.now(),
      mood: selectedMood,
      note: moodNote,
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString()
    };

    setMoodHistory([newEntry, ...moodHistory]);
    setSelectedMood(null);
    setMoodNote('');
    setShowAddModal(false);
  };

  const deleteMoodEntry = (id) => {
    setMoodHistory(moodHistory.filter(entry => entry.id !== id));
  };

  const getMoodStats = () => {
    const moodCounts = {};
    moodHistory.forEach(entry => {
      const moodLabel = entry.mood.label;
      moodCounts[moodLabel] = (moodCounts[moodLabel] || 0) + 1;
    });
    return moodCounts;
  };

  const getRecentMoods = () => {
    const today = new Date().toLocaleDateString();
    const todayEntries = moodHistory.filter(entry => entry.date === today);
    return todayEntries;
  };

  const getWeeklyMoods = () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    return moodHistory.filter(entry => new Date(entry.timestamp) >= oneWeekAgo);
  };

  const moodStats = getMoodStats();
  const recentMoods = getRecentMoods();
  const weeklyMoods = getWeeklyMoods();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Mood Tracker</h1>
        <p className="text-lg opacity-90">Understand your emotional patterns and track your wellness journey</p>
      </div>

      {/* Add Mood Button */}
      <div className="text-center">
        <button
          onClick={() => setShowAddModal(true)}
          className="glass px-8 py-4 rounded-full text-white font-semibold btn-hover inline-flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>How are you feeling?</span>
        </button>
      </div>

      {/* Add Mood Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-6 max-w-md w-full"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-white">How are you feeling?</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-white hover:text-warm-yellow transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mood Selection */}
            <div className="grid grid-cols-4 gap-3 mb-6">
              {moodEmojis.map((mood) => (
                <button
                  key={mood.label}
                  onClick={() => setSelectedMood(mood)}
                  className={`p-3 rounded-xl transition-all ${
                    selectedMood?.label === mood.label
                      ? 'ring-2 ring-white bg-white bg-opacity-20'
                      : 'hover:bg-white hover:bg-opacity-10'
                  }`}
                >
                  <div className="text-3xl mb-1">{mood.emoji}</div>
                  <div className="text-xs text-white opacity-80">{mood.label}</div>
                </button>
              ))}
            </div>

            {/* Note Input */}
            <textarea
              value={moodNote}
              onChange={(e) => setMoodNote(e.target.value)}
              placeholder="Add a note about how you're feeling (optional)"
              className="w-full p-3 rounded-lg bg-white bg-opacity-10 text-white placeholder-white placeholder-opacity-50 border border-white border-opacity-20 focus:outline-none focus:border-white focus:border-opacity-40 mb-4"
              rows={3}
            />

            {/* Save Button */}
            <button
              onClick={saveMoodEntry}
              disabled={!selectedMood}
              className="w-full bg-gradient-to-r from-mint-green to-calm-blue text-white py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed btn-hover"
            >
              Save Mood
            </button>
          </motion.div>
        </div>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-warm-yellow mb-2">{moodHistory.length}</div>
          <div className="text-white opacity-90">Total Entries</div>
        </div>
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-mint-green mb-2">{recentMoods.length}</div>
          <div className="text-white opacity-90">Today's Entries</div>
        </div>
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-gentle-pink mb-2">{weeklyMoods.length}</div>
          <div className="text-white opacity-90">This Week</div>
        </div>
      </div>

      {/* Mood Distribution */}
      {Object.keys(moodStats).length > 0 && (
        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2" />
            Mood Distribution
          </h3>
          <div className="space-y-3">
            {Object.entries(moodStats).map(([moodLabel, count]) => {
              const mood = moodEmojis.find(m => m.label === moodLabel);
              const percentage = (count / moodHistory.length) * 100;
              return (
                <div key={moodLabel} className="flex items-center space-x-3">
                  <div className="text-2xl w-8 text-center">{mood?.emoji}</div>
                  <div className="flex-1">
                    <div className="flex justify-between text-white mb-1">
                      <span>{moodLabel}</span>
                      <span>{count} ({Math.round(percentage)}%)</span>
                    </div>
                    <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
                      <div
                        className={`bg-gradient-to-r ${mood?.color} h-2 rounded-full`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Recent Entries */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <Calendar className="w-5 h-5 mr-2" />
          Recent Entries
        </h3>
        {moodHistory.length === 0 ? (
          <div className="text-center text-white opacity-60 py-8">
            <Heart className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No mood entries yet. Start tracking your emotional journey!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {moodHistory.slice(0, 10).map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white bg-opacity-10 rounded-lg p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="text-2xl">{entry.mood.emoji}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-white">{entry.mood.label}</span>
                        <span className="text-white opacity-60 text-sm">
                          {new Date(entry.timestamp).toLocaleString()}
                        </span>
                      </div>
                      {entry.note && (
                        <p className="text-white opacity-80 text-sm">{entry.note}</p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteMoodEntry(entry.id)}
                    className="text-white opacity-60 hover:text-red-400 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Why Track Your Mood?</h3>
        <div className="space-y-3 text-white opacity-90">
          <p>• Identify patterns in your emotional well-being</p>
          <p>• Recognize triggers that affect your mood</p>
          <p>• Track progress in your mental wellness journey</p>
          <p>• Make informed decisions about self-care</p>
          <p>• Share insights with healthcare providers if needed</p>
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;
