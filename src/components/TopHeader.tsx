import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Bell, MessageCircle, Sun, Moon, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { User as UserType } from '../utils/productData';

interface TopHeaderProps {
  user: UserType | null;
  onSearch?: (query: string) => void;
  onToggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

export function TopHeader({ user, onSearch, onToggleSidebar, isSidebarOpen = true }: TopHeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  return (
    <motion.header 
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#8B4513]/10 shadow-sm"
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between h-16 px-6">
        
        {/* Left Section - Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleSidebar}
            className="lg:hidden text-[#8B4513] hover:bg-[#8B4513]/10"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
          
          {/* Breadcrumb or Current Page */}
          <div className="hidden sm:block">
            <nav className="text-sm text-[#8B4513]/70">
              <span>Trending Closet</span>
              <span className="mx-2">/</span>
              <span className="text-[#8B4513] font-medium">Dashboard</span>
            </nav>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md mx-4">
          <form onSubmit={handleSearch} className="relative">
            <Input
              type="text"
              placeholder="Search products, brands, styles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 h-10 bg-[#FBF8F3] border-[#8B4513]/20 focus:border-[#8B4513] focus:ring-[#8B4513]/20 rounded-xl"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8B4513]/50 w-4 h-4" />
          </form>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center gap-2">
          
          {/* Notifications */}
          <Button
            variant="ghost"
            size="sm"
            className="relative text-[#8B4513] hover:bg-[#8B4513]/10 rounded-xl"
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
            className="relative text-[#8B4513] hover:bg-[#8B4513]/10 rounded-xl hidden sm:flex"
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
            className="text-[#8B4513] hover:bg-[#8B4513]/10 rounded-xl hidden sm:flex"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>

          {/* User Greeting */}
          {user && (
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium text-[#8B4513]">
                Welcome back!
              </p>
              <p className="text-xs text-[#8B4513]/70">
                {user.name}
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.header>
  );
}