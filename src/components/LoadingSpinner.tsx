import React from 'react';
import { motion } from 'motion/react';
import { Crown } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
}

export function LoadingSpinner({ size = 'md', message = 'Loading luxury experience...' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-6 py-20">
      <motion.div
        className={`${sizeClasses[size]} relative`}
        animate={{ rotate: 360 }}
        transition={{ 
          duration: 2, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      >
        <div className="absolute inset-0 rounded-full border-4 border-[#8B4513]/20"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-[#8B4513] border-r-[#A0522D] border-b-transparent border-l-transparent"></div>
        <div className="absolute inset-2 bg-gradient-to-br from-[#D2691E] to-[#B8860B] rounded-full flex items-center justify-center shadow-lg">
          <Crown className="w-1/2 h-1/2 text-white drop-shadow-sm" />
        </div>
      </motion.div>
      
      <motion.div
        className="text-center space-y-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <p className="text-[#8B4513] font-medium text-lg">
          {message}
        </p>
        <p className="text-[#8B4513]/60 text-sm">
          Curating your premium shopping experience
        </p>
      </motion.div>
      
      <motion.div 
        className="flex gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-3 h-3 bg-gradient-to-r from-[#8B4513] to-[#A0522D] rounded-full"
            animate={{ 
              scale: [1, 1.4, 1],
              opacity: [0.4, 1, 0.4]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}