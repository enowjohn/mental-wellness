import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Plus, X, Calendar, Sparkles, Book, Trash2, Edit2, Save } from 'lucide-react';

const gratitudePrompts = [
  "What made you smile today?",
  "What are you thankful for right now?",
  "Who made your day better and how?",
  "What's something beautiful you noticed?",
  "What challenge helped you grow?",
  "What simple pleasure did you enjoy?",
  "What are you looking forward to?",
  "What made you feel proud?"
];

const GratitudeJournal = () => {
  const [entries, setEntries] = useState([]);
  const [newEntry, setNewEntry] = useState('');
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    // Load entries from localStorage
    const savedEntries = localStorage.getItem('gratitudeEntries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
    // Set random prompt
    setCurrentPrompt(gratitudePrompts[Math.floor(Math.random() * gratitudePrompts.length)]);
  }, []);

  useEffect(() => {
    // Save entries to localStorage whenever they change
    localStorage.setItem('gratitudeEntries', JSON.stringify(entries));
  }, [entries]);

  const addEntry = () => {
    if (!newEntry.trim()) return;

    const entry = {
      id: Date.now(),
      text: newEntry.trim(),
      prompt: currentPrompt,
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleDateString()
    };

    setEntries([entry, ...entries]);
    setNewEntry('');
    setShowAddModal(false);
    // Set new random prompt for next entry
    setCurrentPrompt(gratitudePrompts[Math.floor(Math.random() * gratitudePrompts.length)]);
  };

  const deleteEntry = (id) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  const startEditEntry = (entry) => {
    setEditingEntry(entry.id);
    setEditText(entry.text);
  };

  const saveEditEntry = () => {
    setEntries(entries.map(entry => 
      entry.id === editingEntry 
        ? { ...entry, text: editText.trim(), edited: true }
        : entry
    ));
    setEditingEntry(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingEntry(null);
    setEditText('');
  };

  const getTodaysEntries = () => {
    const today = new Date().toLocaleDateString();
    return entries.filter(entry => entry.date === today);
  };

  const getEntryStats = () => {
    const totalDays = new Set(entries.map(entry => entry.date)).size;
    const totalEntries = entries.length;
    const currentStreak = calculateStreak();
    return { totalDays, totalEntries, currentStreak };
  };

  const calculateStreak = () => {
    if (entries.length === 0) return 0;
    
    const dates = [...new Set(entries.map(entry => entry.date))].sort().reverse();
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < dates.length; i++) {
      const entryDate = new Date(dates[i]);
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);
      
      if (entryDate.toDateString() === expectedDate.toDateString()) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  };

  const stats = getEntryStats();
  const todaysEntries = getTodaysEntries();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Gratitude Journal</h1>
        <p className="text-lg opacity-90">Cultivate positivity through daily gratitude practice</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-warm-yellow mb-2">{stats.totalEntries}</div>
          <div className="text-white opacity-90">Total Entries</div>
        </div>
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-mint-green mb-2">{stats.totalDays}</div>
          <div className="text-white opacity-90">Days Practiced</div>
        </div>
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-3xl font-bold text-gentle-pink mb-2">{stats.currentStreak}</div>
          <div className="text-white opacity-90">Day Streak 🔥</div>
        </div>
      </div>

      {/* Add Entry Button */}
      <div className="text-center">
        <button
          onClick={() => setShowAddModal(true)}
          className="glass px-8 py-4 rounded-full text-white font-semibold btn-hover inline-flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Write Gratitude Entry</span>
        </button>
      </div>

      {/* Add Entry Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-6 max-w-lg w-full"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-white">What are you grateful for?</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-white hover:text-warm-yellow transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Prompt */}
            <div className="bg-white bg-opacity-10 rounded-lg p-4 mb-4">
              <div className="flex items-center space-x-2 text-white opacity-90 mb-2">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Today's Prompt:</span>
              </div>
              <p className="text-white text-lg">{currentPrompt}</p>
            </div>

            {/* Text Input */}
            <textarea
              value={newEntry}
              onChange={(e) => setNewEntry(e.target.value)}
              placeholder="Write what you're grateful for..."
              className="w-full p-4 rounded-lg bg-white bg-opacity-10 text-white placeholder-white placeholder-opacity-50 border border-white border-opacity-20 focus:outline-none focus:border-white focus:border-opacity-40 mb-4"
              rows={6}
              autoFocus
            />

            {/* Save Button */}
            <button
              onClick={addEntry}
              disabled={!newEntry.trim()}
              className="w-full bg-gradient-to-r from-gentle-pink to-mint-green text-white py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed btn-hover"
            >
              Save Entry
            </button>
          </motion.div>
        </div>
      )}

      {/* Today's Entries */}
      {todaysEntries.length > 0 && (
        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Today's Gratitude
          </h3>
          <div className="space-y-4">
            {todaysEntries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white bg-opacity-10 rounded-lg p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {editingEntry === entry.id ? (
                      <div className="space-y-3">
                        <textarea
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="w-full p-3 rounded-lg bg-white bg-opacity-20 text-white border border-white border-opacity-30 focus:outline-none focus:border-white focus:border-opacity-50"
                          rows={3}
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={saveEditEntry}
                            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm flex items-center space-x-1"
                          >
                            <Save className="w-3 h-3" />
                            <span>Save</span>
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-lg text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-white mb-2">{entry.text}</p>
                        {entry.prompt && (
                          <p className="text-white opacity-60 text-sm italic mb-2">
                            Prompt: {entry.prompt}
                          </p>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="text-white opacity-60 text-sm">
                            {new Date(entry.timestamp).toLocaleTimeString()}
                            {entry.edited && <span className="ml-2">(edited)</span>}
                          </span>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => startEditEntry(entry)}
                              className="text-white opacity-60 hover:text-warm-yellow transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteEntry(entry.id)}
                              className="text-white opacity-60 hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* All Entries */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <Book className="w-5 h-5 mr-2" />
          All Gratitude Entries
        </h3>
        {entries.length === 0 ? (
          <div className="text-center text-white opacity-60 py-8">
            <Heart className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No gratitude entries yet. Start your practice today!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {entries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white bg-opacity-10 rounded-lg p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {editingEntry === entry.id ? (
                      <div className="space-y-3">
                        <textarea
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="w-full p-3 rounded-lg bg-white bg-opacity-20 text-white border border-white border-opacity-30 focus:outline-none focus:border-white focus:border-opacity-50"
                          rows={3}
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={saveEditEntry}
                            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm flex items-center space-x-1"
                          >
                            <Save className="w-3 h-3" />
                            <span>Save</span>
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-lg text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-white mb-2">{entry.text}</p>
                        {entry.prompt && (
                          <p className="text-white opacity-60 text-sm italic mb-2">
                            Prompt: {entry.prompt}
                          </p>
                        )}
                        <div className="flex items-center justify-between">
                          <span className="text-white opacity-60 text-sm">
                            {new Date(entry.timestamp).toLocaleString()}
                            {entry.edited && <span className="ml-2">(edited)</span>}
                          </span>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => startEditEntry(entry)}
                              className="text-white opacity-60 hover:text-warm-yellow transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteEntry(entry.id)}
                              className="text-white opacity-60 hover:text-red-400 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Benefits */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Benefits of Gratitude Practice</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white opacity-90">
          <div>
            <p className="mb-2">• Improves mental health and well-being</p>
            <p className="mb-2">• Reduces stress and anxiety</p>
            <p className="mb-2">• Enhances sleep quality</p>
          </div>
          <div>
            <p className="mb-2">• Increases resilience to challenges</p>
            <p className="mb-2">• Strengthens relationships</p>
            <p className="mb-2">• Promotes positive thinking patterns</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GratitudeJournal;
