import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Sparkles, MessageCircle, Bot, X, Zap } from 'lucide-react';

interface FloatingAIButtonProps {
  onClick: () => void;
}

export function FloatingAIButton({ onClick }: FloatingAIButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  // Hide tooltip after 5 seconds
  React.useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0, opacity: 0, y: 100 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ delay: 1, type: "spring", stiffness: 300, damping: 20 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Pulsing Background Effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.1, 0.3],
        }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{
          background: 'radial-gradient(circle, rgba(139, 69, 19, 0.3) 0%, transparent 70%)',
        }}
      />

      {/* Main Button */}
      <motion.div
        animate={{
          boxShadow: [
            '0 8px 32px rgba(139, 69, 19, 0.3)',
            '0 12px 48px rgba(139, 69, 19, 0.5)',
            '0 8px 32px rgba(139, 69, 19, 0.3)',
          ],
        }}
        transition={{ duration: 2.5, repeat: Infinity }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button
          size="lg"
          onClick={() => {
            onClick();
            setShowTooltip(false);
          }}
          className="relative bg-gradient-to-r from-[#8B4513] via-[#A0522D] to-[#8B4513] hover:from-[#A0522D] hover:via-[#8B4513] hover:to-[#A0522D] text-white shadow-2xl rounded-full h-16 w-16 p-0 group border-2 border-[#D2691E]/30"
        >
          {/* Inner Glow */}
          <div className="absolute inset-1 bg-gradient-to-r from-[#D2691E]/20 via-transparent to-[#D2691E]/20 rounded-full" />
          
          {/* Icon with Animation */}
          <motion.div
            className="relative z-10"
            animate={{ 
              rotate: isHovered ? [0, 5, -5, 0] : [0, 2, -2, 0],
              scale: isHovered ? [1, 1.1, 1] : [1, 1.05, 1]
            }}
            transition={{ 
              duration: isHovered ? 1 : 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="relative">
              <Sparkles className="h-7 w-7" />
              {/* Tiny sparkle effects */}
              <motion.div
                className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-300 rounded-full"
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.5
                }}
              />
              <motion.div
                className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-white rounded-full"
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 0.8, 0],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  delay: 1
                }}
              />
            </div>
          </motion.div>

          {/* Notification Pulse */}
          <motion.div
            className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.8, 1, 0.8],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-2 h-2 bg-white rounded-full" />
          </motion.div>
        </Button>
      </motion.div>

      {/* Enhanced Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.8 }}
            transition={{ delay: 2, type: "spring", stiffness: 300 }}
            className="absolute right-full top-1/2 -translate-y-1/2 mr-4"
          >
            <div className="bg-white/95 backdrop-blur-md shadow-2xl rounded-xl px-4 py-3 whitespace-nowrap border border-[#8B4513]/10 relative">
              {/* Close button */}
              <button
                onClick={() => setShowTooltip(false)}
                className="absolute -top-1 -right-1 w-5 h-5 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-3 h-3 text-gray-600" />
              </button>
              
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 bg-gradient-to-r from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center">
                  <Bot className="w-3 h-3 text-white" />
                </div>
                <p className="text-sm font-bold text-[#8B4513]">AI Stylist Assistant</p>
              </div>
              
              <p className="text-xs text-gray-600 mb-2">Get personalized fashion advice!</p>
              
              <div className="flex items-center gap-1 text-xs text-[#8B4513]">
                <Zap className="w-3 h-3" />
                <span>Click to chat</span>
              </div>
              
              {/* Arrow */}
              <div className="absolute left-full top-1/2 -translate-y-1/2 w-0 h-0 border-l-8 border-l-white/95 border-t-8 border-t-transparent border-b-8 border-b-transparent" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Particles */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          rotate: 360,
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#D2691E] rounded-full"
            style={{
              top: '20%',
              left: '20%',
              transformOrigin: '40px 40px',
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 1,
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}