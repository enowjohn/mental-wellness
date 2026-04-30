import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Brain, Wind, Clock, Smile, Book, Sparkles, Moon, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Wind,
    title: 'Breathing Exercises',
    description: 'Calm your mind with guided breathing techniques',
    href: '/breathing',
    color: 'from-mint-green to-calm-blue'
  },
  {
    icon: Brain,
    title: 'Meditation Timer',
    description: 'Find peace with customizable meditation sessions',
    href: '/meditation',
    color: 'from-soft-purple to-gentle-pink'
  },
  {
    icon: Smile,
    title: 'Mood Tracking',
    description: 'Understand your emotional patterns',
    href: '/mood',
    color: 'from-warm-yellow to-soft-purple'
  },
  {
    icon: Heart,
    title: 'Gratitude Journal',
    description: 'Cultivate positivity through daily gratitude',
    href: '/gratitude',
    color: 'from-gentle-pink to-mint-green'
  },
  {
    icon: Sparkles,
    title: 'Anxiety Relief',
    description: 'Quick techniques for immediate calm',
    href: '/anxiety',
    color: 'from-calm-blue to-soft-purple'
  },
  {
    icon: Moon,
    title: 'Sleep Stories',
    description: 'Drift off with calming bedtime stories',
    href: '/sleep',
    color: 'from-deep-indigo to-calm-blue'
  }
];

const HomePage = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center text-white"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Welcome to Your Peaceful Space
        </h1>
        <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-3xl mx-auto">
          Your free, private mental wellness companion. No account needed. No data collected. Just practical help when you need it.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/breathing"
            className="glass px-8 py-4 rounded-full text-white font-semibold btn-hover inline-flex items-center justify-center space-x-2"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/emergency"
            className="bg-red-500 hover:bg-red-600 px-8 py-4 rounded-full text-white font-semibold btn-hover inline-flex items-center justify-center space-x-2"
          >
            <Phone className="w-5 h-5" />
            <span>Get Help Now</span>
          </Link>
        </div>
      </motion.div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={feature.href}>
                <div className={`glass rounded-2xl p-6 h-full card-hover bg-gradient-to-br ${feature.color}`}>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="bg-white bg-opacity-20 p-3 rounded-full">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  </div>
                  <p className="text-white opacity-90">{feature.description}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="glass rounded-2xl p-8 text-center"
      >
        <h2 className="text-3xl font-bold text-white mb-6">Why Mindful Moments?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-4xl font-bold text-warm-yellow mb-2">100%</div>
            <p className="text-white opacity-90">Free & Private</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-mint-green mb-2">24/7</div>
            <p className="text-white opacity-90">Always Available</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-gentle-pink mb-2">0</div>
            <p className="text-white opacity-90">Data Collected</p>
          </div>
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="text-center"
      >
        <div className="glass rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-white mb-4">Take the First Step</h2>
          <p className="text-white opacity-90 mb-6 max-w-2xl mx-auto">
            Your mental health journey starts here. Choose a tool that feels right for you right now.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/breathing"
              className="bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-full text-white font-semibold transition-all"
            >
              Try Breathing Exercise
            </Link>
            <Link
              to="/mood"
              className="bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-full text-white font-semibold transition-all"
            >
              Track Your Mood
            </Link>
            <Link
              to="/gratitude"
              className="bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-full text-white font-semibold transition-all"
            >
              Start Gratitude Journal
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HomePage;
