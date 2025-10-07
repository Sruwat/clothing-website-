import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  ShoppingBag, 
  User, 
  Heart, 
  Settings, 
  ShoppingCart,
  Sparkles,
  ChevronDown,
  ChevronRight,
  Crown,
  Shirt,
  Watch,
  Gem,
  MoreHorizontal,
  Star,
  TrendingUp
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { User as UserType } from '../utils/productData';

interface LeftSidebarProps {
  currentPage: string;
  user: UserType | null;
  cartItemsCount: number;
  onNavigate: (page: string) => void;
  onCategoryClick: (category: string) => void;
  onLogin: () => void;
  onLogout: () => void;
}

export function LeftSidebar({ 
  currentPage, 
  user, 
  cartItemsCount, 
  onNavigate, 
  onCategoryClick,
  onLogin,
  onLogout 
}: LeftSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    attire: false,
    accessories: false,
    footwear: false
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const categories = {
    attire: {
      icon: Shirt,
      label: 'Attire',
      subcategories: [
        { id: 'women-ethnic', label: 'Women Ethnic' },
        { id: 'women-western', label: 'Women Western' },
        { id: 'men-ethnic', label: 'Men Ethnic' },
        { id: 'men-western', label: 'Men Western' },
        { id: 'kids-ethnic', label: 'Kids Ethnic' },
        { id: 'kids-western', label: 'Kids Western' }
      ]
    },
    accessories: {
      icon: Watch,
      label: 'Accessories',
      subcategories: [
        { id: 'bags', label: 'Bags' },
        { id: 'jewelry', label: 'Jewelry' },
        { id: 'sunglasses', label: 'Sunglasses' },
        { id: 'watches', label: 'Watches' }
      ]
    },
    footwear: {
      icon: Crown,
      label: 'Footwear',
      subcategories: [
        { id: 'formal-shoes', label: 'Formal Shoes' },
        { id: 'casual-shoes', label: 'Casual Shoes' },
        { id: 'ethnic-footwear', label: 'Ethnic Footwear' },
        { id: 'sports-shoes', label: 'Sports Shoes' }
      ]
    }
  };

  const navigationItems = [
    { id: 'home', icon: Home, label: 'Home', badge: null },
    { id: 'ai-features', icon: Sparkles, label: 'AI Features', badge: 'New' },
    { id: 'wishlist', icon: Heart, label: 'Wishlist', badge: null },
    { id: 'cart', icon: ShoppingCart, label: 'Cart', badge: cartItemsCount > 0 ? cartItemsCount.toString() : null },
    { id: 'profile', icon: User, label: 'Profile', badge: null },
    { id: 'admin', icon: Settings, label: 'Admin', badge: null }
  ];

  return (
    <motion.div 
      className="fixed left-0 top-0 h-screen w-80 bg-gradient-to-b from-[#8B4513] via-[#A0522D] to-[#8B4513] border-r border-[#D2691E]/30 shadow-2xl z-50 overflow-y-auto custom-scrollbar"
      initial={{ x: -320, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -320, opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,255,255,0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
                           radial-gradient(circle at 40% 70%, rgba(255,255,255,0.05) 0%, transparent 50%)`
        }} />
      </div>
      {/* Header */}
      <div className="p-6 border-b border-[#D2691E]/30 relative">
        <motion.div 
          className="flex items-center gap-3 relative z-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.div 
            className="w-12 h-12 bg-gradient-to-br from-[#D2691E] to-[#B8860B] rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
            <Crown className="w-7 h-7 text-white relative z-10" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: -100 }}
              animate={{ x: 100 }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            />
          </motion.div>
          <div>
            <motion.h1 
              className="text-white text-xl font-bold bg-gradient-to-r from-white to-[#FBF8F3] bg-clip-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Trending Closet
            </motion.h1>
            <motion.div 
              className="flex items-center gap-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <p className="text-[#FBF8F3]/80 text-sm">Luxury Fashion</p>
              <TrendingUp className="w-3 h-3 text-[#D2691E]" />
            </motion.div>
          </div>
        </motion.div>
        
        {/* Decorative elements */}
        <motion.div
          className="absolute top-4 right-4 w-2 h-2 bg-[#D2691E] rounded-full"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-4 right-6 w-1 h-1 bg-[#B8860B] rounded-full"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        />
      </div>

      {/* User Profile Section */}
      <div className="p-6 border-b border-[#D2691E]/30">
        {user ? (
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Avatar className="w-12 h-12 border-2 border-[#D2691E]">
              <AvatarFallback className="bg-[#D2691E] text-white">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-white font-medium">{user.name}</p>
              <p className="text-[#FBF8F3]/70 text-sm">{user.email}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="text-[#FBF8F3]/70 hover:text-white hover:bg-[#D2691E]/20"
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button
              onClick={onLogin}
              className="w-full bg-[#D2691E] hover:bg-[#B8860B] text-white border-0"
            >
              Sign In / Register
            </Button>
          </motion.div>
        )}
      </div>

      {/* Navigation Items */}
      <div className="p-4 space-y-2">
        {navigationItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Button
                variant="ghost"
                onClick={() => onNavigate(item.id)}
                className={`w-full justify-start gap-3 h-12 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-[#D2691E]/30 text-white border border-[#D2691E]/50 shadow-lg' 
                    : 'text-[#FBF8F3]/80 hover:bg-[#D2691E]/20 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <Badge 
                    variant="secondary" 
                    className="bg-[#D2691E] text-white text-xs px-2 py-1"
                  >
                    {item.badge}
                  </Badge>
                )}
              </Button>
            </motion.div>
          );
        })}
      </div>

      {/* Categories Section */}
      <div className="p-4 border-t border-[#D2691E]/30">
        <h3 className="text-[#FBF8F3]/70 text-sm font-medium mb-4 px-2">Categories</h3>
        
        {Object.entries(categories).map(([key, category], index) => {
          const Icon = category.icon;
          const isExpanded = expandedSections[key];
          
          return (
            <motion.div
              key={key}
              className="mb-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <Button
                variant="ghost"
                onClick={() => toggleSection(key)}
                className="w-full justify-start gap-3 h-10 rounded-lg text-[#FBF8F3]/80 hover:bg-[#D2691E]/20 hover:text-white"
              >
                <Icon className="w-4 h-4" />
                <span className="flex-1 text-left">{category.label}</span>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </Button>
              
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="ml-6 mt-1 space-y-1"
                  >
                    {category.subcategories.map((subcategory) => (
                      <Button
                        key={subcategory.id}
                        variant="ghost"
                        onClick={() => onCategoryClick(subcategory.id)}
                        className="w-full justify-start h-8 rounded-md text-sm text-[#FBF8F3]/70 hover:bg-[#D2691E]/15 hover:text-white"
                      >
                        {subcategory.label}
                      </Button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-6 mt-auto border-t border-[#D2691E]/30 relative">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Star className="w-3 h-3 text-[#D2691E]" />
            <p className="text-[#FBF8F3]/70 text-xs font-medium">Premium Location</p>
            <Star className="w-3 h-3 text-[#D2691E]" />
          </div>
          <p className="text-[#FBF8F3]/50 text-xs leading-relaxed">
            Alpha 1, D 61, Greater Noida<br />
            Uttar Pradesh, 201301
          </p>
          <motion.div 
            className="mt-3 w-12 h-0.5 bg-gradient-to-r from-transparent via-[#D2691E] to-transparent mx-auto"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}