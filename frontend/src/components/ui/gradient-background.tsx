import React from 'react';
import { motion } from 'framer-motion';

interface GradientBackgroundProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'hero';
  animated?: boolean;
}

export function GradientBackground({ 
  children, 
  variant = 'primary', 
  animated = true 
}: GradientBackgroundProps) {
  const gradients = {
    primary: 'from-blue-50 via-indigo-50 to-purple-50',
    secondary: 'from-purple-50 via-pink-50 to-rose-50',
    hero: 'from-gradient-to-br from-blue-600 via-purple-600 to-indigo-800',
  };

  const animationVariants = {
    animate: {
      background: [
        'linear-gradient(45deg, #3b82f6, #8b5cf6, #6366f1)',
        'linear-gradient(45deg, #8b5cf6, #6366f1, #3b82f6)',
        'linear-gradient(45deg, #6366f1, #3b82f6, #8b5cf6)',
      ],
    },
  };

  return (
    <motion.div
      className={`min-h-screen bg-gradient-to-br ${gradients[variant]} relative overflow-hidden`}
      animate={animated ? animationVariants.animate : {}}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      {/* Animated mesh gradient overlay */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-l from-purple-400/20 to-pink-400/20"
          animate={{
            scale: [1.1, 1, 1.1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Glass morphism overlay */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
