// src/components/AIProjectRecommender.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AIProjectRecommender = () => {
  const [userInterest, setUserInterest] = useState('');
  const [recommendation, setRecommendation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const projects = {
    community: {
      name: "Samajik Portal",
      description: "Perfect for community management! This project handles member profiles, events, job postings, and matrimony services.",
      match: 95,
      tech: "React.js + Django"
    },
    healthcare: {
      name: "Dental Care",
      description: "Great for healthcare needs! Features appointment booking, patient records, and admin management.",
      match: 92,
      tech: "React.js + Django REST"
    },
    ecommerce: {
      name: "Creative Cube",
      description: "Ideal for e-commerce! Includes product listings, shopping cart, and order management.",
      match: 88,
      tech: "React.js + Ant Design"
    }
  };

  const getRecommendation = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const interest = userInterest.toLowerCase();
    let rec = null;
    
    if (interest.includes('community') || interest.includes('social') || interest.includes('member')) {
      rec = projects.community;
    } else if (interest.includes('health') || interest.includes('clinic') || interest.includes('appointment')) {
      rec = projects.healthcare;
    } else if (interest.includes('shop') || interest.includes('product') || interest.includes('cart')) {
      rec = projects.ecommerce;
    } else {
      rec = {
        name: "Multiple Projects",
        description: "Based on your interest, I'd recommend checking out all three projects! Each demonstrates different aspects of full-stack development.",
        match: 85,
        tech: "React.js + Django Stack"
      };
    }
    
    setRecommendation(rec);
    setIsLoading(false);
  };

  return (
    <div className="fixed left-8 top-1/3 z-40 hidden lg:block">
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 w-72 overflow-hidden"
      >
        {/* Header with minimize button */}
        <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors" onClick={() => setIsMinimized(!isMinimized)}>
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <h3 className="text-sm font-bold text-gradient">AI Project Matcher</h3>
          </div>
          
          {/* Minimize/Maximize button */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setIsMinimized(!isMinimized);
            }}
            className="text-gray-400 hover:text-white transition-colors"
          >
            {isMinimized ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </button>
        </div>

        {/* Content with animation */}
        <AnimatePresence>
          {!isMinimized && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4">
                <p className="text-xs text-gray-400 mb-3">
                  Tell me what you're looking for and I'll recommend the best project!
                </p>
                
                <input
                  type="text"
                  value={userInterest}
                  onChange={(e) => setUserInterest(e.target.value)}
                  placeholder="e.g., community platform, healthcare, e-commerce"
                  className="w-full px-3 py-2 text-sm bg-white/10 rounded-lg border border-white/10 focus:border-primary focus:outline-none text-white mb-2"
                />
                
                <button
                  onClick={getRecommendation}
                  disabled={isLoading || !userInterest}
                  className="w-full py-2 bg-gradient-to-r from-primary to-secondary rounded-lg text-sm font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {isLoading ? 'Analyzing...' : 'Get AI Recommendation'}
                </button>
                
                {recommendation && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 p-3 bg-primary/10 rounded-lg border border-primary/20"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-primary text-sm">{recommendation.name}</h4>
                      <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                        {recommendation.match}% Match
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 mb-2">{recommendation.description}</p>
                    <p className="text-xs text-secondary">Tech: {recommendation.tech}</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default AIProjectRecommender;