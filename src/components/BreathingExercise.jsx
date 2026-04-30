import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wind, Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';

const breathingPatterns = [
  {
    name: '4-7-8 Breathing',
    description: 'Calm anxiety and promote sleep',
    inhale: 4,
    hold1: 7,
    exhale: 8,
    hold2: 0,
    color: 'from-mint-green to-calm-blue'
  },
  {
    name: 'Box Breathing',
    description: 'Reduce stress and improve focus',
    inhale: 4,
    hold1: 4,
    exhale: 4,
    hold2: 4,
    color: 'from-soft-purple to-gentle-pink'
  },
  {
    name: 'Deep Belly Breathing',
    description: 'Relaxation and mindfulness',
    inhale: 4,
    hold1: 0,
    exhale: 6,
    hold2: 0,
    color: 'from-warm-yellow to-mint-green'
  },
  {
    name: 'Energizing Breath',
    description: 'Quick energy boost',
    inhale: 2,
    hold1: 0,
    exhale: 1,
    hold2: 0,
    color: 'from-gentle-pink to-soft-purple'
  }
];

const BreathingExercise = () => {
  const [selectedPattern, setSelectedPattern] = useState(breathingPatterns[0]);
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState('inhale');
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [totalCycles, setTotalCycles] = useState(5);

  const phases = {
    inhale: { duration: selectedPattern.inhale, label: 'Inhale', instruction: 'Breathe in slowly' },
    hold1: { duration: selectedPattern.hold1, label: 'Hold', instruction: 'Hold your breath' },
    exhale: { duration: selectedPattern.exhale, label: 'Exhale', instruction: 'Breathe out slowly' },
    hold2: { duration: selectedPattern.hold2, label: 'Hold', instruction: 'Hold before next breath' }
  };

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          // Move to next phase
          const phaseOrder = ['inhale', 'hold1', 'exhale', 'hold2'];
          const currentIndex = phaseOrder.indexOf(currentPhase);
          let nextIndex = (currentIndex + 1) % 4;
          
          // Skip phases with 0 duration
          while (phases[phaseOrder[nextIndex]].duration === 0) {
            nextIndex = (nextIndex + 1) % 4;
          }
          
          const nextPhase = phaseOrder[nextIndex];
          setCurrentPhase(nextPhase);
          
          // Check if we completed a full cycle
          if (nextPhase === 'inhale' && currentIndex === 3) {
            const newCycles = cycles + 1;
            setCycles(newCycles);
            
            if (newCycles >= totalCycles) {
              setIsActive(false);
              return 0;
            }
          }
          
          return phases[nextPhase].duration;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, currentPhase, cycles, totalCycles, selectedPattern]);

  const startExercise = () => {
    setIsActive(true);
    setCycles(0);
    setCurrentPhase('inhale');
    setTimeRemaining(selectedPattern.inhale);
  };

  const stopExercise = () => {
    setIsActive(false);
    setTimeRemaining(0);
    setCurrentPhase('inhale');
  };

  const resetExercise = () => {
    stopExercise();
    setCycles(0);
  };

  const playSound = () => {
    if (!isMuted) {
      // Create a simple tone using Web Audio API
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 440; // A4 note
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    }
  };

  useEffect(() => {
    if (isActive && timeRemaining === 0) {
      playSound();
    }
  }, [timeRemaining, isActive, isMuted]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Breathing Exercises</h1>
        <p className="text-lg opacity-90">Find calm and balance through controlled breathing</p>
      </div>

      {/* Pattern Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {breathingPatterns.map((pattern) => (
          <button
            key={pattern.name}
            onClick={() => {
              setSelectedPattern(pattern);
              resetExercise();
            }}
            className={`glass rounded-xl p-4 text-left transition-all ${
              selectedPattern.name === pattern.name
                ? 'ring-2 ring-white bg-gradient-to-r ' + pattern.color
                : 'hover:bg-white hover:bg-opacity-10'
            }`}
          >
            <h3 className="text-lg font-semibold text-white mb-1">{pattern.name}</h3>
            <p className="text-white opacity-80 text-sm">{pattern.description}</p>
          </button>
        ))}
      </div>

      {/* Breathing Visualization */}
      <div className="glass rounded-2xl p-8">
        <div className="flex flex-col items-center">
          {/* Breathing Circle */}
          <div className="relative w-48 h-48 mb-8">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-mint-green to-calm-blue rounded-full opacity-30"
              animate={{
                scale: currentPhase === 'inhale' ? 1.5 : currentPhase === 'exhale' ? 0.8 : 1,
                opacity: currentPhase === 'inhale' ? 0.6 : currentPhase === 'exhale' ? 0.2 : 0.3,
              }}
              transition={{ duration: phases[currentPhase].duration, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute inset-4 bg-gradient-to-r from-soft-purple to-gentle-pink rounded-full opacity-40"
              animate={{
                scale: currentPhase === 'inhale' ? 1.3 : currentPhase === 'exhale' ? 0.9 : 1,
                opacity: currentPhase === 'inhale' ? 0.5 : currentPhase === 'exhale' ? 0.3 : 0.4,
              }}
              transition={{ duration: phases[currentPhase].duration, ease: "easeInOut" }}
            />
            <div className="absolute inset-8 bg-white rounded-full flex items-center justify-center">
              <Wind className="w-12 h-12 text-calm-blue" />
            </div>
          </div>

          {/* Current Phase Display */}
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-white mb-2">{phases[currentPhase].label}</h2>
            <p className="text-white opacity-80 mb-4">{phases[currentPhase].instruction}</p>
            <div className="text-5xl font-bold text-warm-yellow">{timeRemaining}</div>
          </div>

          {/* Progress */}
          <div className="w-full max-w-md mb-6">
            <div className="flex justify-between text-white opacity-80 text-sm mb-2">
              <span>Cycle {cycles + 1} of {totalCycles}</span>
              <span>{Math.round(((cycles + (4 - ['inhale', 'hold1', 'exhale', 'hold2'].indexOf(currentPhase)) / 4) / totalCycles) * 100)}%</span>
            </div>
            <div className="w-full bg-white bg-opacity-20 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-mint-green to-calm-blue h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((cycles + (4 - ['inhale', 'hold1', 'exhale', 'hold2'].indexOf(currentPhase)) / 4) / totalCycles) * 100}%`
                }}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-4">
            <button
              onClick={isActive ? stopExercise : startExercise}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 p-4 rounded-full text-white btn-hover"
            >
              {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </button>
            <button
              onClick={resetExercise}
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

          {/* Cycle Settings */}
          <div className="mt-6 flex items-center space-x-4">
            <label className="text-white">Cycles:</label>
            <input
              type="range"
              min="1"
              max="20"
              value={totalCycles}
              onChange={(e) => setTotalCycles(parseInt(e.target.value))}
              disabled={isActive}
              className="w-32"
            />
            <span className="text-white font-semibold">{totalCycles}</span>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">How to Use</h3>
        <div className="space-y-3 text-white opacity-90">
          <p>• Find a comfortable position and relax your shoulders</p>
          <p>• Follow the visual cues and breathing instructions</p>
          <p>• Try to breathe through your nose if possible</p>
          <p>• Focus on the sensation of your breath</p>
          <p>• If your mind wanders, gently bring it back to your breath</p>
        </div>
      </div>
    </div>
  );
};

export default BreathingExercise;
