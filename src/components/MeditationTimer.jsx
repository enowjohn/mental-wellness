import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Brain, Play, Pause, RotateCcw, Volume2, VolumeX, Clock, Sparkles } from 'lucide-react';

const meditationSounds = [
  { name: 'Silence', frequency: 0, icon: '🔇' },
  { name: 'Bell', frequency: 800, icon: '🔔' },
  { name: 'Chime', frequency: 1200, icon: '🎵' },
  { name: 'Bowl', frequency: 440, icon: '🏺' }
];

const meditationDurations = [
  { minutes: 3, label: 'Quick Break' },
  { minutes: 5, label: 'Short Session' },
  { minutes: 10, label: 'Standard' },
  { minutes: 15, label: 'Deep Focus' },
  { minutes: 20, label: 'Extended' },
  { minutes: 30, label: 'Full Session' }
];

const MeditationTimer = () => {
  const [duration, setDuration] = useState(10);
  const [timeRemaining, setTimeRemaining] = useState(10 * 60);
  const [isActive, setIsActive] = useState(false);
  const [selectedSound, setSelectedSound] = useState(meditationSounds[0]);
  const [isMuted, setIsMuted] = useState(false);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isActive && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((time) => {
          if (time <= 1) {
            completeSession();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, timeRemaining]);

  const playSound = (frequency, duration = 1000) => {
    if (!isMuted && frequency > 0) {
      try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration / 1000);
      } catch (error) {
        console.log('Audio playback not available');
      }
    }
  };

  const startSession = () => {
    setIsActive(true);
    setSessionStarted(true);
    if (selectedSound.frequency > 0) {
      playSound(selectedSound.frequency, 2000);
    }
  };

  const pauseSession = () => {
    setIsActive(false);
  };

  const resetSession = () => {
    setIsActive(false);
    setSessionStarted(false);
    setTimeRemaining(duration * 60);
  };

  const completeSession = () => {
    setIsActive(false);
    setSessionStarted(false);
    setSessionsCompleted(sessionsCompleted + 1);
    if (selectedSound.frequency > 0) {
      playSound(selectedSound.frequency, 3000);
    }
  };

  const changeDuration = (minutes) => {
    if (!isActive) {
      setDuration(minutes);
      setTimeRemaining(minutes * 60);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = sessionStarted ? ((duration * 60 - timeRemaining) / (duration * 60)) * 100 : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Meditation Timer</h1>
        <p className="text-lg opacity-90">Find peace and clarity with guided meditation sessions</p>
      </div>

      {/* Timer Display */}
      <div className="glass rounded-2xl p-8">
        <div className="flex flex-col items-center">
          {/* Animated Circle */}
          <div className="relative w-64 h-64 mb-8">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth="8"
                fill="none"
              />
              <motion.circle
                cx="128"
                cy="128"
                r="120"
                stroke="url(#gradient)"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 120}`}
                strokeDashoffset={`${2 * Math.PI * 120 * (1 - progress / 100)}`}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6EE7B7" />
                  <stop offset="100%" stopColor="#6B8DD6" />
                </linearGradient>
              </defs>
            </svg>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Brain className={`w-12 h-12 text-calm-blue mb-4 ${sessionStarted ? 'animate-pulse-slow' : ''}`} />
              <div className="text-5xl font-bold text-white">{formatTime(timeRemaining)}</div>
              {sessionStarted && (
                <div className="text-white opacity-80 mt-2">
                  {isActive ? 'Meditating...' : 'Paused'}
                </div>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4 mb-6">
            <button
              onClick={isActive ? pauseSession : startSession}
              disabled={timeRemaining === 0 && sessionStarted}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 disabled:opacity-50 disabled:cursor-not-allowed p-4 rounded-full text-white btn-hover"
            >
              {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </button>
            <button
              onClick={resetSession}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 p-4 rounded-full text-white btn-hover"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 p-4 rounded-full text-white btn-hover"
            >
              {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
            </button>
          </div>

          {/* Sessions Completed */}
          {sessionsCompleted > 0 && (
            <div className="text-center text-white opacity-90">
              <Sparkles className="w-5 h-5 inline mr-2" />
              Sessions completed: {sessionsCompleted}
            </div>
          )}
        </div>
      </div>

      {/* Duration Selection */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Session Duration</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {meditationDurations.map((option) => (
            <button
              key={option.minutes}
              onClick={() => changeDuration(option.minutes)}
              disabled={isActive}
              className={`p-3 rounded-lg transition-all ${
                duration === option.minutes
                  ? 'bg-gradient-to-r from-mint-green to-calm-blue text-white'
                  : 'bg-white bg-opacity-10 hover:bg-opacity-20 text-white disabled:opacity-50'
              }`}
            >
              <div className="font-semibold">{option.minutes} min</div>
              <div className="text-sm opacity-80">{option.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Sound Selection */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Session Sounds</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {meditationSounds.map((sound) => (
            <button
              key={sound.name}
              onClick={() => setSelectedSound(sound)}
              className={`p-4 rounded-lg transition-all ${
                selectedSound.name === sound.name
                  ? 'bg-gradient-to-r from-soft-purple to-gentle-pink text-white'
                  : 'bg-white bg-opacity-10 hover:bg-opacity-20 text-white'
              }`}
            >
              <div className="text-2xl mb-2">{sound.icon}</div>
              <div className="font-semibold">{sound.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Meditation Tips */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Meditation Tips</h3>
        <div className="space-y-3 text-white opacity-90">
          <p>• Find a quiet, comfortable space where you won't be disturbed</p>
          <p>• Sit with your back straight but relaxed, or lie down if preferred</p>
          <p>• Close your eyes or soften your gaze</p>
          <p>• Focus on your breath, noticing the sensation of each inhale and exhale</p>
          <p>• When your mind wanders, gently return your focus to your breath</p>
          <p>• Don't judge yourself - meditation is a practice, not perfection</p>
        </div>
      </div>
    </div>
  );
};

export default MeditationTimer;
