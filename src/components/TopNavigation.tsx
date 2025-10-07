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
  Crown,
  Shirt,
  Watch,
  Gem,
  Search,
  Bell,
  MessageCircle,
  Sun,
  Moon,
  Menu,
  X,
  Star,
  TrendingUp
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { User as UserType } from '../utils/productData';

interface TopNavigationProps {
  currentPage: string;
  user: UserType | null;
  cartItemsCount: number;
  onNavigate: (page: string) => void;
  onCategoryClick: (category: string) => void;
  onLogin: () => void;
  onLogout: () => void;
  onSearch?: (query: string) => void;
}

export function TopNavigation({ 
  currentPage, 
  user, 
  cartItemsCount, 
  onNavigate, 
  onCategoryClick,
  onLogin,
  onLogout,
  onSearch
}: TopNavigationProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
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
    { id: 'blog', icon: MessageCircle, label: 'Blog', badge: null },
    { id: 'ai-features', icon: Sparkles, label: 'AI Features', badge: 'New' },
    { id: 'wishlist', icon: Heart, label: 'Wishlist', badge: null },
    { id: 'cart', icon: ShoppingCart, label: 'Cart', badge: cartItemsCount > 0 ? cartItemsCount.toString() : null },
    { id: 'profile', icon: User, label: 'Profile', badge: null }
  ];

  return (
    <>
      {/* Main Top Navigation */}
      <motion.header 
        className="sticky top-0 z-50 bg-gradient-to-r from-[#8B4513] via-[#A0522D] to-[#8B4513] shadow-2xl"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,255,255,0.1) 0%, transparent 50%),
                             radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
            backgroundSize: '100px 100px'
          }} />
        </div>

        <div className="relative z-10">
          {/* Main Header */}
          <div className="flex items-center justify-between h-16 px-4 lg:px-8">
            
            {/* Left Section - Logo and Brand */}
            <div className="flex items-center gap-4">
              <motion.div 
                className="flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-10 h-10 bg-gradient-to-br from-[#D2691E] to-[#B8860B] rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden"
                  whileHover={{ rotate: 5 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                  <Crown className="w-6 h-6 text-white relative z-10" />
                </motion.div>
                <div className="hidden sm:block">
                  <h1 className="text-white text-lg font-bold bg-gradient-to-r from-white to-[#FBF8F3] bg-clip-text">
                    Trending Closet
                  </h1>
                  <div className="flex items-center gap-1">
                    <p className="text-[#FBF8F3]/80 text-xs">Luxury Fashion</p>
                    <TrendingUp className="w-3 h-3 text-[#D2691E]" />
                  </div>
                </div>
              </motion.div>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-white hover:bg-white/20"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>

            {/* Center Section - Search */}
            <div className="flex-1 max-w-2xl mx-4 hidden md:block">
              <form onSubmit={handleSearch} className="relative">
                <Input
                  type="text"
                  placeholder="Search products, brands, styles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 h-11 bg-white/10 backdrop-blur-md border-white/20 focus:border-white/40 focus:ring-white/20 rounded-xl text-white placeholder:text-white/70"
                />
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70 w-5 h-5" />
              </form>
            </div>

            {/* Right Section - Actions and User */}
            <div className="flex items-center gap-3">
              
              {/* Quick Actions */}
              <div className="hidden lg:flex items-center gap-2">
                {/* Notifications */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate('notifications')}
                  className="relative text-white hover:bg-white/20 rounded-xl"
                >
                  <Bell className="w-5 h-5" />
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs"
                  >
                    3
                  </Badge>
                </Button>

                {/* Messages */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate('messages')}
                  className="relative text-white hover:bg-white/20 rounded-xl"
                >
                  <MessageCircle className="w-5 h-5" />
                  <Badge 
                    variant="secondary" 
                    className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs bg-[#D2691E] text-white"
                  >
                    2
                  </Badge>
                </Button>

                {/* Dark Mode Toggle */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="text-white hover:bg-white/20 rounded-xl"
                >
                  {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </Button>
              </div>

              {/* User Section */}
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="hidden lg:block text-right">
                    <p className="text-white text-sm font-medium">Welcome back!</p>
                    <p className="text-white/70 text-xs">{user.name}</p>
                  </div>
                  <Button
                    variant="ghost"
                    onClick={() => onNavigate('profile')}
                    className="p-1 rounded-xl hover:bg-white/20"
                  >
                    <Avatar className="w-8 h-8 border-2 border-[#D2691E]">
                      <AvatarFallback className="bg-[#D2691E] text-white text-sm">
                        {user.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={onLogin}
                  className="bg-[#D2691E] hover:bg-[#B8860B] text-white border-0 rounded-xl px-4 py-2"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>

          {/* Desktop Navigation Bar */}
          <div className="hidden lg:block border-t border-white/20">
            <div className="flex items-center justify-between px-8 py-3">
              
              {/* Main Navigation Items */}
              <div className="flex items-center gap-6">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  
                  return (
                    <motion.div key={item.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="ghost"
                        onClick={() => onNavigate(item.id)}
                        className={`flex items-center gap-2 h-10 px-4 rounded-xl transition-all duration-200 ${
                          isActive 
                            ? 'bg-white/20 text-white border border-white/30 shadow-lg' 
                            : 'text-white/80 hover:bg-white/20 hover:text-white'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="font-medium">{item.label}</span>
                        {item.badge && (
                          <Badge 
                            variant="secondary" 
                            className="bg-[#D2691E] text-white text-xs px-2 py-1 ml-1"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Button>
                    </motion.div>
                  );
                })}
              </div>

              {/* Categories Dropdown */}
              <div className="flex items-center gap-4">
                {Object.entries(categories).map(([key, category]) => {
                  const Icon = category.icon;
                  
                  return (
                    <div key={key} className="relative group">
                      <Button
                        variant="ghost"
                        onMouseEnter={() => setExpandedCategory(key)}
                        onMouseLeave={() => setExpandedCategory(null)}
                        className="flex items-center gap-2 h-10 px-4 rounded-xl text-white/80 hover:bg-white/20 hover:text-white transition-all duration-200"
                      >
                        <Icon className="w-4 h-4" />
                        <span className="font-medium">{category.label}</span>
                        <ChevronDown className="w-3 h-3" />
                      </Button>

                      {/* Dropdown Menu */}
                      <AnimatePresence>
                        {expandedCategory === key && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            onMouseEnter={() => setExpandedCategory(key)}
                            onMouseLeave={() => setExpandedCategory(null)}
                            className="absolute top-full left-0 mt-1 w-56 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl border border-[#8B4513]/10 overflow-hidden z-50"
                          >
                            <div className="p-2">
                              {category.subcategories.map((subcategory, index) => (
                                <motion.div
                                  key={subcategory.id}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: index * 0.05 }}
                                >
                                  <Button
                                    variant="ghost"
                                    onClick={() => {
                                      onCategoryClick(subcategory.id);
                                      setExpandedCategory(null);
                                    }}
                                    className="w-full justify-start h-9 rounded-lg text-[#8B4513] hover:bg-[#8B4513]/10 transition-all duration-200"
                                  >
                                    {subcategory.label}
                                  </Button>
                                </motion.div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu Content */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden fixed top-16 left-0 right-0 bg-gradient-to-b from-[#8B4513] via-[#A0522D] to-[#8B4513] shadow-2xl z-50 max-h-[calc(100vh-4rem)] overflow-y-auto custom-scrollbar"
            >
              {/* Mobile Search */}
              <div className="p-4 border-b border-white/20">
                <form onSubmit={handleSearch} className="relative">
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 h-10 bg-white/10 backdrop-blur-md border-white/20 focus:border-white/40 focus:ring-white/20 rounded-xl text-white placeholder:text-white/70"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 w-4 h-4" />
                </form>
              </div>

              {/* Mobile Navigation Items */}
              <div className="p-4 space-y-2">
                {navigationItems.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Button
                        variant="ghost"
                        onClick={() => {
                          onNavigate(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`w-full justify-start gap-3 h-12 rounded-xl transition-all duration-200 ${
                          isActive 
                            ? 'bg-white/20 text-white border border-white/30 shadow-lg' 
                            : 'text-white/80 hover:bg-white/20 hover:text-white'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="flex-1 text-left font-medium">{item.label}</span>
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

              {/* Mobile Categories */}
              <div className="p-4 border-t border-white/20">
                <h3 className="text-white/70 text-sm font-medium mb-4 px-2">Categories</h3>
                
                {Object.entries(categories).map(([key, category], index) => {
                  const Icon = category.icon;
                  const isExpanded = expandedCategory === key;
                  
                  return (
                    <motion.div
                      key={key}
                      className="mb-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <Button
                        variant="ghost"
                        onClick={() => setExpandedCategory(isExpanded ? null : key)}
                        className="w-full justify-start gap-3 h-10 rounded-lg text-white/80 hover:bg-white/20 hover:text-white"
                      >
                        <Icon className="w-4 h-4" />
                        <span className="flex-1 text-left font-medium">{category.label}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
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
                                onClick={() => {
                                  onCategoryClick(subcategory.id);
                                  setIsMobileMenuOpen(false);
                                }}
                                className="w-full justify-start h-8 rounded-md text-sm text-white/70 hover:bg-white/15 hover:text-white"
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

              {/* Mobile Footer */}
              <div className="p-6 border-t border-white/20">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Star className="w-3 h-3 text-[#D2691E]" />
                    <p className="text-white/70 text-xs font-medium">Premium Location</p>
                    <Star className="w-3 h-3 text-[#D2691E]" />
                  </div>
                  <p className="text-white/50 text-xs leading-relaxed">
                    Alpha 1, D 61, Greater Noida<br />
                    Uttar Pradesh, 201301
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}