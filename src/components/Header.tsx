import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, User, Menu, X, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './ui/dropdown-menu';
import { motion, AnimatePresence } from 'motion/react';
import { User as UserType } from '../utils/productData';

interface HeaderProps {
  onCartClick: () => void;
  onProfileClick: () => void;
  onCategoryClick: (category: string) => void;
  onAIFeaturesClick: () => void;
  onHomeClick: () => void;
  onAdminClick?: () => void;
  cartItemsCount: number;
  user?: UserType | null;
  onLogin: () => void;
  onLogout: () => void;
}

export function Header({ onCartClick, onProfileClick, onCategoryClick, onAIFeaturesClick, onHomeClick, onAdminClick, cartItemsCount, user, onLogin, onLogout }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Attire', category: 'attire', submenu: ['Women Ethnic', 'Women Western', 'Men Ethnic', 'Men Casual', 'Men Formal', 'Kids'] },
    { name: 'Accessories', category: 'accessories', submenu: ['Bags', 'Jewelry', 'Sunglasses', 'Belts', 'Watches'] },
    { name: 'Footwear', category: 'footwear', submenu: ['Women', 'Men', 'Kids'] },
    { name: 'AI Stylist', category: 'ai-features' },
    { name: 'Blog', category: 'blog' },
    { name: 'Sale', category: 'Sale' }
  ];

  return (
    <header className="bg-gradient-to-r from-[#FBF8F3] to-white shadow-lg sticky top-0 z-50 border-b border-[#D2691E]/20">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0 cursor-pointer"
            onClick={onHomeClick}
          >
            <h1 className="text-2xl font-serif text-[#8B4513] tracking-wide">
              Trending Closet
            </h1>
            <p className="text-xs text-[#D2691E] -mt-1">Fashion Forward</p>
          </motion.div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Input 
                placeholder="Search for attire, accessories, footwear..." 
                className="pl-10 border-[#D2691E] focus:ring-[#D2691E]"
              />
              <Search className="absolute left-3 top-3 h-4 w-4 text-[#D2691E]" />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="relative hover:bg-[#D2691E]/10"
              onClick={onCartClick}
            >
              <ShoppingBag className="h-5 w-5 text-[#8B4513]" />
              {cartItemsCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-[#D2691E] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium"
                >
                  {cartItemsCount}
                </motion.span>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-[#D2691E]/10 hidden sm:flex"
            >
              <Heart className="h-5 w-5 text-[#8B4513]" />
            </Button>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full hover:bg-[#D2691E]/10">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback className="bg-[#D2691E] text-white">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium">{user.name}</p>
                      <p className="w-48 truncate text-sm text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onProfileClick}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Heart className="mr-2 h-4 w-4" />
                    <span>Wishlist</span>
                  </DropdownMenuItem>
                  {onAdminClick && (
                    <DropdownMenuItem onClick={onAdminClick}>
                      <User className="mr-2 h-4 w-4" />
                      <span>Admin Panel</span>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className="hover:bg-[#D2691E]/10"
                onClick={onLogin}
              >
                <User className="h-5 w-5 text-[#8B4513]" />
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center justify-center border-t border-[#D2691E]/20 py-3">
          {navItems.map((item, index) => (
            <motion.button
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="px-6 py-2 text-[#8B4513] hover:text-[#D2691E] font-medium transition-colors relative group"
              onClick={() => {
                if (item.category === 'ai-features') {
                  onAIFeaturesClick();
                } else {
                  onCategoryClick(item.category);
                }
              }}
            >
              {item.name}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4af37] scale-x-0 group-hover:scale-x-100 transition-transform origin-left"
                whileHover={{ scaleX: 1 }}
              />
            </motion.button>
          ))}
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-[#d4af37]/20 py-4 space-y-2"
            >
              <div className="px-4 py-2">
                <Input 
                  placeholder="Search..." 
                  className="border-[#d4af37] focus:ring-[#d4af37]"
                />
              </div>
              {navItems.map((item) => (
                <button
                  key={item.name}
                  className="block w-full text-left px-4 py-2 text-[#8B4513] hover:bg-[#D2691E]/10 transition-colors"
                  onClick={() => {
                    if (item.category === 'ai-features') {
                      onAIFeaturesClick();
                    } else {
                      onCategoryClick(item.category);
                    }
                    setIsMenuOpen(false);
                  }}
                >
                  {item.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}