import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Globe, Users, Heart, AlertTriangle, ChevronDown, ChevronUp, MapPin, Clock } from 'lucide-react';

const emergencyResources = [
  {
    category: 'Crisis Hotlines',
    icon: Phone,
    color: 'from-red-400 to-red-600',
    resources: [
      {
        name: 'National Suicide Prevention Lifeline',
        number: '988',
        description: '24/7 free and confidential support for people in distress',
        available: '24/7'
      },
      {
        name: 'Crisis Text Line',
        number: 'Text HOME to 741741',
        description: 'Text with a trained crisis counselor for free',
        available: '24/7'
      },
      {
        name: 'SAMHSA National Helpline',
        number: '1-800-662-4357',
        description: 'Treatment referral and information service',
        available: '24/7'
      },
      {
        name: 'National Domestic Violence Hotline',
        number: '1-800-799-7233',
        description: 'Confidential support for domestic violence victims',
        available: '24/7'
      }
    ]
  },
  {
    category: 'Mental Health Support',
    icon: Heart,
    color: 'from-pink-400 to-rose-500',
    resources: [
      {
        name: 'NAMI Helpline',
        number: '1-800-950-6264',
        description: 'National Alliance on Mental Illness support and resources',
        available: 'Mon-Fri 10am-10pm ET'
      },
      {
        name: 'Anxiety & Depression Association',
        number: '1-240-485-1001',
        description: 'Information and support for anxiety and depression',
        available: 'Mon-Fri 9am-5pm ET'
      },
      {
        name: 'The Trevor Project',
        number: '1-866-488-7386',
        description: 'Crisis intervention and suicide prevention for LGBTQ youth',
        available: '24/7'
      },
      {
        name: 'Veterans Crisis Line',
        number: '1-800-273-8255 (Press 1)',
        description: 'Support for veterans in crisis',
        available: '24/7'
      }
    ]
  },
  {
    category: 'Substance Abuse',
    icon: AlertTriangle,
    color: 'from-orange-400 to-amber-500',
    resources: [
      {
        name: 'SAMHSA Helpline',
        number: '1-800-662-4357',
        description: 'Substance abuse and mental health services',
        available: '24/7'
      },
      {
        name: 'Alcoholics Anonymous',
        number: '1-212-870-3400',
        description: 'Support for alcohol addiction recovery',
        available: '24/7'
      },
      {
        name: 'Narcotics Anonymous',
        number: '1-855-928-8777',
        description: 'Support for drug addiction recovery',
        available: '24/7'
      }
    ]
  },
  {
    category: 'International Resources',
    icon: Globe,
    color: 'from-blue-400 to-indigo-500',
    resources: [
      {
        name: 'International Association for Suicide Prevention',
        number: 'Visit website for country-specific numbers',
        description: 'Global crisis helplines directory',
        available: 'Varies by location'
      },
      {
        name: 'Befrienders Worldwide',
        number: 'Visit website for local resources',
        description: 'Emotional support helplines worldwide',
        available: 'Varies by location'
      },
      {
        name: 'UK Samaritans',
        number: '116 123',
        description: 'UK emotional support helpline',
        available: '24/7'
      },
      {
        name: 'Canada Crisis Services',
        number: '1-833-456-4566',
        description: 'Canada-wide crisis support',
        available: '24/7'
      }
    ]
  }
];

const EmergencyResources = () => {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const filteredResources = emergencyResources.map(category => ({
    ...category,
    resources: category.resources.filter(resource =>
      resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.resources.length > 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center text-white">
        <h1 className="text-4xl font-bold mb-4">Emergency Resources</h1>
        <p className="text-lg opacity-90">Help is available. You are not alone.</p>
      </div>

      {/* Emergency Warning */}
      <div className="bg-red-500 bg-opacity-20 border-2 border-red-400 rounded-2xl p-6">
        <div className="flex items-center space-x-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-red-400" />
          <h2 className="text-xl font-bold text-red-400">If you're in immediate danger</h2>
        </div>
        <div className="space-y-2 text-white">
          <p className="font-semibold">Call 911 or go to your nearest emergency room</p>
          <p className="opacity-90">For life-threatening emergencies, don't wait - get help immediately</p>
        </div>
      </div>

      {/* Search */}
      <div className="glass rounded-2xl p-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search for resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-4 rounded-lg bg-white bg-opacity-10 text-white placeholder-white placeholder-opacity-50 border border-white border-opacity-20 focus:outline-none focus:border-white focus:border-opacity-40"
          />
        </div>
      </div>

      {/* Resource Categories */}
      <div className="space-y-6">
        {filteredResources.map((category) => {
          const Icon = category.icon;
          const isExpanded = expandedCategory === category.category;
          
          return (
            <motion.div
              key={category.category}
              className="glass rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggleCategory(category.category)}
                className="w-full p-6 text-left flex items-center justify-between"
              >
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-full bg-gradient-to-r ${category.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{category.category}</h3>
                    <p className="text-white opacity-80">{category.resources.length} resources available</p>
                  </div>
                </div>
                <div className="text-white">
                  {isExpanded ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                </div>
              </button>
              
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="border-t border-white border-opacity-20"
                >
                  <div className="p-6 space-y-4">
                    {category.resources.map((resource, index) => (
                      <motion.div
                        key={resource.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white bg-opacity-10 rounded-lg p-4"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-lg font-semibold text-white">{resource.name}</h4>
                          <span className="text-white opacity-60 text-sm">{resource.available}</span>
                        </div>
                        <p className="text-white opacity-90 mb-2">{resource.description}</p>
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-warm-yellow" />
                          <span className="text-warm-yellow font-semibold">{resource.number}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Quick Access Numbers */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Quick Access</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="bg-red-500 bg-opacity-20 border border-red-400 rounded-lg p-4 text-left hover:bg-red-500 hover:bg-opacity-30 transition-all">
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-red-400" />
              <div>
                <div className="font-bold text-white">988</div>
                <div className="text-white opacity-80 text-sm">Suicide & Crisis Lifeline</div>
              </div>
            </div>
          </button>
          <button className="bg-blue-500 bg-opacity-20 border border-blue-400 rounded-lg p-4 text-left hover:bg-blue-500 hover:bg-opacity-30 transition-all">
            <div className="flex items-center space-x-3">
              <MessageCircle className="w-5 h-5 text-blue-400" />
              <div>
                <div className="font-bold text-white">741741</div>
                <div className="text-white opacity-80 text-sm">Crisis Text Line</div>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Safety Planning */}
      <div className="glass rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Create a Safety Plan</h3>
        <div className="space-y-3 text-white opacity-90">
          <p>• Identify warning signs and triggers</p>
          <p>• List coping strategies that work for you</p>
          <p>• Have contact numbers ready</p>
          <p>• Remove access to means of self-harm</p>
          <p>• Share your plan with trusted people</p>
          <p>• Keep emergency numbers easily accessible</p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="glass rounded-2xl p-6 border border-yellow-400 border-opacity-50">
        <h3 className="text-lg font-semibold text-white mb-3">Important Notice</h3>
        <div className="space-y-2 text-white opacity-90 text-sm">
          <p>
            This application is not a substitute for professional medical advice, diagnosis, or treatment. 
            If you are experiencing a mental health emergency, please contact a healthcare professional 
            or emergency services immediately.
          </p>
          <p>
            The resources provided are for informational purposes only. We are not responsible for the 
            quality or availability of services provided by third-party organizations.
          </p>
        </div>
      </div>

      {/* Hope Message */}
      <div className="text-center glass rounded-2xl p-8">
        <Heart className="w-12 h-12 text-gentle-pink mx-auto mb-4 animate-pulse-slow" />
        <h3 className="text-2xl font-bold text-white mb-4">You Are Not Alone</h3>
        <p className="text-white opacity-90 max-w-2xl mx-auto">
          Millions of people face mental health challenges every day. Reaching out for help is a sign of strength, 
          not weakness. There is hope, and there are people who want to support you through this.
        </p>
      </div>
    </div>
  );
};

export default EmergencyResources;
