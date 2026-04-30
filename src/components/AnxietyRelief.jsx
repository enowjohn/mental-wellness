import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Play, Pause, RotateCcw, Eye, Hand, Brain, Heart, Volume2, VolumeX } from 'lucide-react';

const anxietyTechniques = [
  {
    id: 'grounding',
    name: '5-4-3-2-1 Grounding',
    description: 'Use your senses to ground yourself in the present moment',
    icon: Eye,
    color: 'from-mint-green to-calm-blue',
    duration: 300
  },
  {
    id: 'progressive',
    name: 'Progressive Muscle Relaxation',
    description: 'Release tension by tensing and relaxing muscle groups',
    icon: Hand,
    color: 'from-soft-purple to-gentle-pink',
    duration: 600
  },
  {
    id: 'mindfulness',
    name: 'Mindful Observation',
    description: 'Practice non-judgmental awareness of your thoughts',
    icon: Brain,
    color: 'from-warm-yellow to-mint-green',
    duration: 180
  },
  {
    id: 'affirmations',
    name: 'Calming Affirmations',
    description: 'Repeat positive statements to reduce anxiety',
    icon: Heart,
    color: 'from-gentle-pink to-soft-purple',
    duration: 240
  }
];

const groundingSteps = [
  'Look around and name 5 things you can SEE',
  'Notice 4 things you can physically FEEL',
  'Acknowledge 3 things you can HEAR',
  'Identify 2 things you can SMELL',
  'Name 1 thing you can TASTE'
];

const muscleGroups = [
  { name: 'Hands', instruction: 'Clench your fists tightly, hold, then release' },
  { name: 'Arms', instruction: 'Tense your biceps, hold, then release' },
  { name: 'Shoulders', instruction: 'Shrug your shoulders up to your ears, hold, then release' },
  { name: 'Face', instruction: 'Scrunch your face, hold, then release' },
  { name: 'Chest', instruction: 'Take a deep breath and hold, then exhale completely' },
  { name: 'Stomach', instruction: 'Tense your stomach muscles, hold, then release' },
  { name: 'Legs', instruction: 'Tense your thigh muscles, hold, then release' },
  { name: 'Feet', instruction: 'Curl your toes, hold, then release' }
];

const affirmations = [
  'I am safe and I am calm',
  'This feeling is temporary and it will pass',
  'I have overcome challenges before',
  'I am stronger than my anxiety',
  'I breathe in peace and breathe out tension',
  'I am in control of my thoughts',
  'I choose to focus on the present moment',
  'I deserve to feel peaceful and relaxed'
];

const AnxietyRelief = () => {
  const [selectedTechnique, setSelectedTechnique] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (!isActive || !selectedTechnique) return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          // Move to next step or complete
          if (selectedTechnique.id === 'grounding') {
            if (currentStep < groundingSteps.length - 1) {
              setCurrentStep(currentStep + 1);
              return 30; // 30 seconds per step
            } else {
              completeTechnique();
              return 0;
            }
          } else if (selectedTechnique.id === 'progressive') {
            if (currentStep < muscleGroups.length - 1) {
              setCurrentStep(currentStep + 1);
              return 45; // 45 seconds per muscle group
            } else {
              completeTechnique();
              return 0;
            }
          } else if (selectedTechnique.id === 'mindfulness') {
            if (currentStep < 2) { // 3 steps total
              setCurrentStep(currentStep + 1);
              return 60; // 60 seconds per step
            } else {
              completeTechnique();
              return 0;
            }
          } else if (selectedTechnique.id === 'affirmations') {
            if (currentStep < affirmations.length - 1) {
              setCurrentStep(currentStep + 1);
              return 30; // 30 seconds per affirmation
            } else {
              completeTechnique();
              return 0;
            }
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, currentStep, selectedTechnique]);

  const startTechnique = (technique) => {
    setSelectedTechnique(technique);
    setIsActive(true);
    setCurrentStep(0);
    setTimeRemaining(technique.id === 'grounding' ? 30 : 
                    technique.id === 'progressive' ? 45 : 
                    technique.id === 'mindfulness' ? 60 : 30);
  };

  const stopTechnique = () => {
    setIsActive(false);
  };

  const resetTechnique = () => {
    setIsActive(false);
    setCurrentStep(0);
    if (selectedTechnique) {
      setTimeRemaining(selectedTechnique.id === 'grounding' ? 30 : 
                      selectedTechnique.id === 'progressive' ? 45 : 
                      selectedTechnique.id === 'mindfulness' ? 60 : 30);
    }
  };

  const completeTechnique = () => {
    setIsActive(false);
    playCompletionSound();
  };

  const playSound = (frequency = 440, duration = 500) => {
    if (!isMuted) {
      try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration / 1000);
      } catch (error) {
        console.log('Audio playback not available');
      }
    }
  };

  const playCompletionSound = () => {
    playSound(523, 200); // C5 note
    setTimeout(() => playSound(659, 200), 200); // E5 note
    setTimeout(() => playSound(784, 400), 400); // G5 note
  };

  const getCurrentInstruction = () => {
    if (!selectedTechnique) return '';
    
    switch (selectedTechnique.id) {
      case 'grounding':
        return groundingSteps[currentStep];
      case 'progressive':
        return muscleGroups[currentStep]?.instruction || '';
      case 'mindfulness':
        const mindfulnessSteps = [
          'Close your eyes and notice your thoughts without judgment',
          'Observe your thoughts like clouds passing in the sky',
          'Return your focus to your breath whenever your mind wanders'
        ];
        return mindfulnessSteps[currentStep];
      case 'affirmations':
        return affirmations[currentStep];
      default:
        return '';
    }
  };

  const getProgress = () => {
    if (!selectedTechnique) return 0;
    
    let totalSteps = 0;
    switch (selectedTechnique.id) {
      case 'grounding':
        totalSteps = groundingSteps.length;
        break;
      case 'progressive':
        totalSteps = muscleGroups.length;
        break;
      case 'mindfulness':
        totalSteps = 3;
        break;
      case 'affirmations':
        totalSteps = affirmations.length;
        break;
      default:
        return 0;
    }
    
    return ((currentStep + 1) / totalSteps) * 100;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Anxiety Relief Techniques</h1>
        <p className="text-lg opacity-90">Quick exercises to help you find calm when you need it most</p>
      </div>

      {/* Technique Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {anxietyTechniques.map((technique) => {
          const Icon = technique.icon;
          return (
            <button
              key={technique.id}
              onClick={() => startTechnique(technique)}
              disabled={isActive}
              className={`glass rounded-2xl p-6 text-left transition-all ${
                selectedTechnique?.id === technique.id
                  ? 'ring-2 ring-white bg-gradient-to-r ' + technique.color
                  : 'hover:bg-white hover:bg-opacity-10 disabled:opacity-50'
              }`}
            >
              <div className="flex items-center space-x-4 mb-3">
                <div className="bg-white bg-opacity-20 p-3 rounded-full">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{technique.name}</h3>
                  <p className="text-white opacity-80 text-sm">{Math.floor(technique.duration / 60)} min</p>
                </div>
              </div>
              <p className="text-white opacity-90">{technique.description}</p>
            </button>
          );
        })}
      </div>

      {/* Active Technique Display */}
      {selectedTechnique && (
        <div className="glass rounded-2xl p-8">
          <div className="text-center">
            {/* Technique Icon */}
            <div className="mb-6">
              <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${selectedTechnique.color}`}>
                <selectedTechnique.icon className="w-12 h-12 text-white" />
              </div>
            </div>

            {/* Technique Name */}
            <h2 className="text-2xl font-bold text-white mb-6">{selectedTechnique.name}</h2>

            {/* Current Instruction */}
            <div className="mb-8">
              <div className="text-3xl font-bold text-warm-yellow mb-4">{timeRemaining}s</div>
              <p className="text-xl text-white mb-2">{getCurrentInstruction()}</p>
            </div>

            {/* Progress */}
            <div className="w-full max-w-md mx-auto mb-8">
              <div className="flex justify-between text-white opacity-80 text-sm mb-2">
                <span>Step {currentStep + 1}</span>
                <span>{Math.round(getProgress())}%</span>
              </div>
              <div className="w-full bg-white bg-opacity-20 rounded-full h-3">
                <motion.div
                  className={`bg-gradient-to-r ${selectedTechnique.color} h-3 rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: `${getProgress()}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={isActive ? stopTechnique : () => startTechnique(selectedTechnique)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 p-4 rounded-full text-white btn-hover"
              >
                {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              </button>
              <button
                onClick={resetTechnique}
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
          </div>
        </div>
      )}

      {/* Quick Tips */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Quick Anxiety Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white opacity-90">
          <div>
            <p className="mb-2">• Remember that anxiety is temporary</p>
            <p className="mb-2">• Focus on your breathing - slow and steady</p>
            <p className="mb-2">• Ground yourself using your five senses</p>
          </div>
          <div>
            <p className="mb-2">• Challenge anxious thoughts with facts</p>
            <p className="mb-2">• Practice progressive muscle relaxation</p>
            <p className="mb-2">• Use positive affirmations</p>
          </div>
        </div>
      </div>

      {/* Emergency Resources */}
      <div className="glass rounded-2xl p-6 border-2 border-red-400 border-opacity-50">
        <h3 className="text-xl font-semibold text-white mb-4">🚨 Need Immediate Help?</h3>
        <p className="text-white opacity-90 mb-4">
          If you're experiencing severe anxiety or a panic attack, reach out for help:
        </p>
        <div className="space-y-2 text-white">
          <p>• Call 911 for immediate medical assistance</p>
          <p>• Text HOME to 741741 for crisis support</p>
          <p>• Call the National Suicide Prevention Lifeline: 988</p>
          <p>• Reach out to a trusted friend, family member, or therapist</p>
        </div>
      </div>
    </div>
  );
};

export default AnxietyRelief;
