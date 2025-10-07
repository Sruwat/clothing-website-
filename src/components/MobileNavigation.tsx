import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Search, 
  Heart, 
  ShoppingBag, 
  User, 
  Menu,
  X,
  Crown,
  Sparkles,
  Camera,
  TrendingUp
} from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface MobileNavigationProps {
  currentPage: string;
  cartItemsCount: number;
  wishlistCount: number;
  user: any;
  onNavigate: (page: string) => void;
  onLogin: () => void;
}

export function MobileNavigation({ 
  currentPage, 
  cartItemsCount, 
  wishlistCount, 
  user, 
  onNavigate, 
  onLogin 
}: MobileNavigationProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const navItems = [
    { 
      id: 'home', 
      label: 'Home', 
      icon: Home, 
      active: currentPage === 'home' 
    },
    { 
      id: 'products', 
      label: 'Shop', 
      icon: Search, 
      active: currentPage === 'products' 
    },
    { 
      id: 'wishlist', 
      label: 'Wishlist', 
      icon: Heart, 
      active: currentPage === 'wishlist',
      badge: wishlistCount > 0 ? wishlistCount : undefined
    },
    { 
      id: 'cart', 
      label: 'Cart', 
      icon: ShoppingBag, 
      active: currentPage === 'cart',
      badge: cartItemsCount > 0 ? cartItemsCount : undefined
    },
    { 
      id: 'profile', 
      label: user ? 'Profile' : 'Login', 
      icon: User, 
      active: currentPage === 'profile' 
    }
  ];

  const quickActions = [
    { 
      id: 'ai-features', 
      label: 'AI Features', 
      icon: Camera, 
      color: 'from-blue-500 to-purple-600' 
    },
    { 
      id: 'trending', 
      label: 'Trending', 
      icon: TrendingUp, 
      color: 'from-orange-500 to-red-600' 
    }
  ];

  const handleNavigation = (itemId: string) => {
    if (itemId === 'profile' && !user) {
      onLogin();
    } else {
      onNavigate(itemId);
    }
    setIsExpanded(false);
  };

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50">
        {/* Backdrop */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        
        {/* Navigation Bar */}
        <motion.div
          className="relative bg-white/95 backdrop-blur-lg border-t border-[#8B4513]/10 shadow-2xl"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="flex items-center justify-around px-2 py-2">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className="relative flex flex-col items-center justify-center p-2 min-w-0 flex-1"
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className={`relative p-2 rounded-xl transition-all duration-300 ${
                    item.active 
                      ? 'bg-gradient-to-br from-[#8B4513] to-[#A0522D] text-white shadow-lg' 
                      : 'text-[#8B4513]/70 hover:text-[#8B4513] hover:bg-[#8B4513]/5'
                  }`}>
                    <Icon className="w-5 h-5" />
                    
                    {/* Badge */}
                    {item.badge && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
                      >
                        {item.badge > 99 ? '99+' : item.badge}
                      </motion.div>
                    )}
                    
                    {/* Active Indicator */}
                    {item.active && (
                      <motion.div
                        layoutId="mobileActiveIndicator"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                  </div>
                  
                  <span className={`text-xs mt-1 font-medium transition-colors ${
                    item.active ? 'text-[#8B4513]' : 'text-[#8B4513]/60'
                  }`}>
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
            
            {/* Expandable Menu Button */}
            <motion.button
              onClick={() => setIsExpanded(!isExpanded)}
              className="relative flex flex-col items-center justify-center p-2 min-w-0"
              whileTap={{ scale: 0.9 }}
            >
              <div className={`relative p-2 rounded-xl transition-all duration-300 ${
                isExpanded
                  ? 'bg-gradient-to-br from-[#D2691E] to-[#B8860B] text-white shadow-lg' 
                  : 'text-[#8B4513]/70 hover:text-[#8B4513] hover:bg-[#8B4513]/5'
              }`}>
                <AnimatePresence mode="wait">
                  {isExpanded ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <span className={`text-xs mt-1 font-medium transition-colors ${
                isExpanded ? 'text-[#8B4513]' : 'text-[#8B4513]/60'
              }`}>
                More
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Expanded Quick Actions */}
      <AnimatePresence>
        {isExpanded && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
              onClick={() => setIsExpanded(false)}
            />
            
            {/* Quick Actions Panel */}
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="lg:hidden fixed bottom-20 left-4 right-4 z-50"
            >
              <div className="bg-white/95 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-[#8B4513]/10">
                <div className="flex items-center gap-3 mb-6">
                  <Crown className="w-6 h-6 text-[#D2691E]" />
                  <h3 className="text-lg font-bold text-[#8B4513]">Quick Actions</h3>
                  <Sparkles className="w-5 h-5 text-[#B8860B]" />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action, index) => {
                    const Icon = action.icon;
                    return (
                      <motion.button
                        key={action.id}
                        onClick={() => handleNavigation(action.id)}
                        className={`p-4 rounded-xl bg-gradient-to-br ${action.color} text-white shadow-lg hover:shadow-xl transition-all duration-300 text-left`}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Icon className="w-6 h-6 mb-2" />
                        <p className="font-semibold">{action.label}</p>
                      </motion.button>
                    );
                  })}
                </div>
                
                {/* Premium Features */}
                <div className="mt-6 p-4 bg-gradient-to-r from-[#8B4513]/10 to-[#D2691E]/10 rounded-xl border border-[#8B4513]/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Crown className="w-4 h-4 text-[#D2691E]" />
                    <span className="text-sm font-semibold text-[#8B4513]">Premium Features</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button 
                      onClick={() => handleNavigation('ai-features')}
                      className="text-left text-[#8B4513]/70 hover:text-[#8B4513] transition-colors"
                    >
                      • Virtual Try-On
                    </button>
                    <button 
                      onClick={() => handleNavigation('ai-features')}
                      className="text-left text-[#8B4513]/70 hover:text-[#8B4513] transition-colors"
                    >
                      • AI Stylist
                    </button>
                    <button 
                      onClick={() => handleNavigation('admin')}
                      className="text-left text-[#8B4513]/70 hover:text-[#8B4513] transition-colors"
                    >
                      • Admin Panel
                    </button>
                    <button 
                      onClick={() => handleNavigation('analytics')}
                      className="text-left text-[#8B4513]/70 hover:text-[#8B4513] transition-colors"
                    >
                      • Analytics
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}