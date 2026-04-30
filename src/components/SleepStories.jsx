import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Moon, Play, Pause, Volume2, VolumeX, Clock, Sparkles, Cloud, Star, Trees, Waves } from 'lucide-react';

const sleepStories = [
  {
    id: 'forest',
    title: 'Enchanted Forest Walk',
    description: 'A peaceful journey through a magical forest at twilight',
    duration: '15 min',
    category: 'Nature',
    icon: Trees,
    color: 'from-green-400 to-emerald-500',
    content: [
      "Imagine yourself standing at the edge of an ancient forest...",
      "The tall trees reach up to touch the fading light of day...",
      "You take your first step onto the soft moss-covered path...",
      "The forest welcomes you with open arms...",
      "Each step you take brings you deeper into tranquility...",
      "The sounds of nature surround you in perfect harmony...",
      "You feel completely safe and at peace in this magical place...",
      "The forest guides you toward deep, restful sleep..."
    ]
  },
  {
    id: 'ocean',
    title: 'Ocean Waves Meditation',
    description: 'Drift away with the rhythmic sounds of gentle waves',
    duration: '20 min',
    category: 'Water',
    icon: Waves,
    color: 'from-blue-400 to-cyan-500',
    content: [
      "Picture yourself standing on a peaceful beach at sunset...",
      "The waves gently lap at the shore in a steady rhythm...",
      "You can feel the warm sand beneath your feet...",
      "The ocean breeze carries away all your worries...",
      "Each wave that comes in brings peace...",
      "Each wave that goes out takes tension with it...",
      "You are completely safe and supported by the ocean...",
      "Let the rhythm guide you into deep sleep..."
    ]
  },
  {
    id: 'stars',
    title: 'Stargazer\'s Dream',
    description: 'Journey through the cosmos and find your inner peace',
    duration: '12 min',
    category: 'Cosmic',
    icon: Star,
    color: 'from-purple-400 to-indigo-500',
    content: [
      "Look up at the endless blanket of stars above you...",
      "Each star represents a peaceful thought or dream...",
      "You feel weightless, floating among the constellations...",
      "The universe holds you in its gentle embrace...",
      "All your worries dissolve into the cosmic energy...",
      "You are connected to everything and everyone...",
      "The stars sing you a lullaby of peace...",
      "Drift into the sweetest sleep under their watchful light..."
    ]
  },
  {
    id: 'clouds',
    title: 'Cloud Floating Journey',
    description: 'Float on soft clouds and let your mind wander freely',
    duration: '18 min',
    category: 'Sky',
    icon: Cloud,
    color: 'from-pink-400 to-rose-500',
    content: [
      "Imagine yourself lying on the softest cloud imaginable...",
      "The cloud gently supports your entire body...",
      "You float higher and higher into the peaceful sky...",
      "Below you, the world looks peaceful and distant...",
      "The cloud carries you wherever you need to go...",
      "You are completely safe and supported...",
      "The sky wraps you in its peaceful embrace...",
      "Let yourself drift into the most restful sleep..."
    ]
  },
  {
    id: 'garden',
    title: 'Secret Garden Sanctuary',
    description: 'Find peace in a hidden garden of eternal spring',
    duration: '25 min',
    category: 'Nature',
    icon: Sparkles,
    color: 'from-green-300 to-teal-400',
    content: [
      "You discover a hidden gate to a secret garden...",
      "As you enter, the air fills with the scent of flowers...",
      "Every plant and flower is in perfect bloom...",
      "A gentle stream flows through the garden...",
      "You find a comfortable spot to rest and observe...",
      "Butterflies dance around you in joyful patterns...",
      "The garden\'s peace fills every cell of your body...",
      "This is your sanctuary, your place of perfect peace..."
    ]
  },
  {
    id: 'mountain',
    title: 'Mountain Peak Peace',
    description: 'Reach the summit of tranquility and clarity',
    duration: '16 min',
    category: 'Adventure',
    icon: Moon,
    color: 'from-gray-400 to-slate-500',
    content: [
      "You begin a gentle ascent up a sacred mountain...",
      "Each step brings you closer to the peaceful summit...",
      "The air becomes crisper and more refreshing...",
      "You can see for miles from your climbing position...",
      "The mountain supports your journey with strength...",
      "As you reach the peak, all worries fall away...",
      "You are standing on top of the world in peace...",
      "The mountain breeze guides you into deep sleep..."
    ]
  }
];

const ambientSounds = [
  { name: 'None', frequency: 0, icon: '🔇' },
  { name: 'Rain', frequency: 200, icon: '🌧️' },
  { name: 'Thunder', frequency: 100, icon: '⛈️' },
  { name: 'Wind', frequency: 300, icon: '🌬️' }
];

const SleepStories = () => {
  const [selectedStory, setSelectedStory] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSegment, setCurrentSegment] = useState(0);
  const [selectedSound, setSelectedSound] = useState(ambientSounds[0]);
  const [isMuted, setIsMuted] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const intervalRef = useRef(null);
  const ambientRef = useRef(null);

  useEffect(() => {
    if (isPlaying && selectedStory) {
      intervalRef.current = setInterval(() => {
        setCurrentSegment((prev) => {
          if (prev < selectedStory.content.length - 1) {
            return prev + 1;
          } else {
            completeStory();
            return 0;
          }
        });
      }, 120000); // 2 minutes per segment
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
  }, [isPlaying, selectedStory]);

  useEffect(() => {
    // Handle ambient sounds
    if (selectedSound.frequency > 0 && !isMuted) {
      startAmbientSound();
    } else {
      stopAmbientSound();
    }

    return () => stopAmbientSound();
  }, [selectedSound, isMuted]);

  const startAmbientSound = () => {
    if (ambientRef.current) {
      stopAmbientSound();
    }

    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = selectedSound.frequency;
      oscillator.type = 'sine';
      
      gainNode.gain.value = volume;
      
      oscillator.start();
      ambientRef.current = { oscillator, gainNode, audioContext };
    } catch (error) {
      console.log('Ambient sound not available');
    }
  };

  const stopAmbientSound = () => {
    if (ambientRef.current) {
      try {
        ambientRef.current.oscillator.stop();
        ambientRef.current = null;
      } catch (error) {
        // Already stopped
      }
    }
  };

  const playStory = (story) => {
    setSelectedStory(story);
    setIsPlaying(true);
    setCurrentSegment(0);
  };

  const pauseStory = () => {
    setIsPlaying(false);
  };

  const resetStory = () => {
    setIsPlaying(false);
    setCurrentSegment(0);
  };

  const completeStory = () => {
    setIsPlaying(false);
    playCompletionSound();
  };

  const playCompletionSound = () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 262; // C4 note
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2000 / 1000);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 2000 / 1000);
    } catch (error) {
      console.log('Audio playback not available');
    }
  };

  const getProgress = () => {
    if (!selectedStory) return 0;
    return ((currentSegment + 1) / selectedStory.content.length) * 100;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Sleep Stories</h1>
        <p className="text-lg opacity-90">Drift into peaceful sleep with calming bedtime stories</p>
      </div>

      {/* Story Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sleepStories.map((story) => {
          const Icon = story.icon;
          return (
            <button
              key={story.id}
              onClick={() => playStory(story)}
              disabled={isPlaying}
              className={`glass rounded-2xl p-6 text-left transition-all ${
                selectedStory?.id === story.id
                  ? 'ring-2 ring-white bg-gradient-to-r ' + story.color
                  : 'hover:bg-white hover:bg-opacity-10 disabled:opacity-50'
              }`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="bg-white bg-opacity-20 p-2 rounded-full">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{story.title}</h3>
                  <p className="text-white opacity-80 text-sm">{story.duration} • {story.category}</p>
                </div>
              </div>
              <p className="text-white opacity-90 text-sm">{story.description}</p>
            </button>
          );
        })}
      </div>

      {/* Story Player */}
      {selectedStory && (
        <div className="glass rounded-2xl p-8">
          <div className="text-center">
            {/* Story Icon */}
            <div className="mb-6">
              <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${selectedStory.color}`}>
                <selectedStory.icon className="w-12 h-12 text-white" />
              </div>
            </div>

            {/* Story Title */}
            <h2 className="text-2xl font-bold text-white mb-6">{selectedStory.title}</h2>

            {/* Current Content */}
            <div className="mb-8 max-w-2xl mx-auto">
              <motion.div
                key={currentSegment}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xl text-white leading-relaxed"
              >
                {selectedStory.content[currentSegment]}
              </motion.div>
            </div>

            {/* Progress */}
            <div className="w-full max-w-md mx-auto mb-8">
              <div className="flex justify-between text-white opacity-80 text-sm mb-2">
                <span>Part {currentSegment + 1} of {selectedStory.content.length}</span>
                <span>{Math.round(getProgress())}%</span>
              </div>
              <div className="w-full bg-white bg-opacity-20 rounded-full h-3">
                <motion.div
                  className={`bg-gradient-to-r ${selectedStory.color} h-3 rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: `${getProgress()}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center space-x-4 mb-6">
              <button
                onClick={isPlaying ? pauseStory : () => playStory(selectedStory)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 p-4 rounded-full text-white btn-hover"
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              </button>
              <button
                onClick={resetStory}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 p-4 rounded-full text-white btn-hover"
              >
                <Clock className="w-6 h-6" />
              </button>
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 p-4 rounded-full text-white btn-hover"
              >
                {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
              </button>
            </div>

            {/* Ambient Sound Selection */}
            <div className="mb-6">
              <h4 className="text-white opacity-80 mb-3">Ambient Sounds</h4>
              <div className="flex justify-center space-x-3">
                {ambientSounds.map((sound) => (
                  <button
                    key={sound.name}
                    onClick={() => setSelectedSound(sound)}
                    className={`p-3 rounded-lg transition-all ${
                      selectedSound.name === sound.name
                        ? 'bg-white bg-opacity-30'
                        : 'bg-white bg-opacity-10 hover:bg-opacity-20'
                    }`}
                  >
                    <div className="text-2xl">{sound.icon}</div>
                    <div className="text-xs text-white mt-1">{sound.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Volume Control */}
            {selectedSound.frequency > 0 && (
              <div className="flex items-center justify-center space-x-4">
                <span className="text-white opacity-80">Volume:</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={(e) => {
                    const newVolume = parseFloat(e.target.value);
                    setVolume(newVolume);
                    if (ambientRef.current) {
                      ambientRef.current.gainNode.gain.value = newVolume;
                    }
                  }}
                  className="w-32"
                />
                <span className="text-white font-semibold">{Math.round(volume * 100)}%</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sleep Tips */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Better Sleep Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white opacity-90">
          <div>
            <p className="mb-2">• Listen to stories 30 minutes before bedtime</p>
            <p className="mb-2">• Keep your bedroom cool and dark</p>
            <p className="mb-2">• Avoid screens 1 hour before sleep</p>
          </div>
          <div>
            <p className="mb-2">• Practice the same bedtime routine</p>
            <p className="mb-2">• Use calming scents like lavender</p>
            <p className="mb-2">• Keep a gratitude journal by your bed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SleepStories;
