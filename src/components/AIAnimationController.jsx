// src/components/AIAnimationController.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AIAnimationController = () => {
  const [animationSpeed, setAnimationSpeed] = useState('normal');
  const [isReduced, setIsReduced] = useState(false);

  useEffect(() => {
    // Detect user preference for reduced motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsReduced(prefersReduced);
    
    // Apply animation speed
    const root = document.documentElement;
    let duration = 0.5;
    if (animationSpeed === 'slow') duration = 1;
    if (animationSpeed === 'fast') duration = 0.2;
    if (isReduced) duration = 0;
    
    root.style.setProperty('--animation-duration', `${duration}s`);
  }, [animationSpeed, isReduced]);

  return (
    <div className="fixed right-8 top-40 z-40 hidden lg:block">
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-white/5 backdrop-blur-sm rounded-2xl p-3 border border-white/10"
      >
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span className="text-xs text-gradient">Animation Speed</span>
        </div>
        
        <div className="flex gap-1">
          {['slow', 'normal', 'fast'].map((speed) => (
            <button
              key={speed}
              onClick={() => setAnimationSpeed(speed)}
              className={`px-2 py-1 text-xs rounded-lg transition-all ${
                animationSpeed === speed 
                  ? 'bg-primary text-white' 
                  : 'bg-white/10 text-gray-400 hover:bg-white/20'
              }`}
            >
              {speed}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AIAnimationController;