import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Star, Heart, ShoppingBag, Eye, Play, ArrowRight, Crown, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { EnhancedProductCard } from './EnhancedProductCard';
import { PageTransition, FadeInSection, StaggerContainer, StaggerItem } from './PageTransition';
import { sampleProducts, mainCategories, User } from '../utils/productData';

interface TrendingClosetHomePageProps {
  onProductClick: (productId: string) => void;
  onCategoryClick: (category: string) => void;
  user?: User | null;
  onAddToCart: (productId: string, size?: string, color?: string) => void;
  onWishlistToggle: (productId: string) => void;
}

export function TrendingClosetHomePage({
  onProductClick,
  onCategoryClick,
  user,
  onAddToCart,
  onWishlistToggle
}: TrendingClosetHomePageProps) {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [isLeftPaneFixed, setIsLeftPaneFixed] = useState(true);

  const heroSlides = [
    {
      title: "Trending Closet",
      subtitle: "Where Fashion Meets Innovation",
      description: "Discover your perfect style with AI-powered fashion recommendations",
      image: "https://images.unsplash.com/photo-1676716107070-1f9ef2a1ac3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBicm93biUyMGFlc3RoZXRpYyUyMGx1eHVyeXxlbnwxfHx8fDE3NTg2OTg2MTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      cta: "Launch Virtual Stylist"
    },
    {
      title: "AI-Powered Style",
      subtitle: "Personalized Fashion Experience",
      description: "Get outfit suggestions based on your skin tone, body texture, and occasion",
      image: "https://images.unsplash.com/photo-1611787524147-c6b02d5e4270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBmYXNoaW9uJTIwcG9ydHJhaXQlMjB3YXJtJTIwbGlnaHRpbmd8ZW58MXx8fHwxNzU4Njk4NjIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      cta: "Try Virtual Try-On"
    },
    {
      title: "Luxury Collection",
      subtitle: "Curated for the Modern You",
      description: "Premium attire, accessories, and footwear from the finest collections",
      image: "https://images.unsplash.com/photo-1611048268330-53de574cae3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwYm91dGlxdWUlMjBpbnRlcmlvciUyMGJyb3dufGVufDF8fHx8MTc1ODY5ODYxOHww&ixlib=rb-4.1.0&q=80&w=1080",
      cta: "Explore Collection"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = sampleProducts.filter(p => p.isBestSeller || p.isNew).slice(0, 6);
  const newArrivals = sampleProducts.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3]">
      {/* Dual Pane Layout */}
      <div className="flex min-h-screen">
        {/* Fixed Left Pane */}
        <motion.div 
          className={`${isLeftPaneFixed ? 'fixed' : 'relative'} left-0 top-0 w-1/3 h-screen bg-gradient-to-b from-[#8B4513] via-[#A0522D] to-[#D2691E] z-10 overflow-hidden`}
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Navigation Menu */}
          <div className="p-8 h-full flex flex-col justify-between">
            <div>
              {/* Brand Logo */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-12"
              >
                <h1 className="text-4xl font-serif text-white mb-2">Trending Closet</h1>
                <p className="text-[#FFFEF7] opacity-80">Fashion Forward</p>
              </motion.div>

              {/* Navigation Items */}
              <nav className="space-y-6">
                {mainCategories.map((category, index) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="group cursor-pointer"
                    onClick={() => onCategoryClick(category.id)}
                  >
                    <div className="flex items-center justify-between p-4 rounded-lg hover:bg-white/10 transition-all duration-300">
                      <div>
                        <h3 className="text-xl text-white group-hover:text-[#FBF8F3] transition-colors">
                          {category.name}
                        </h3>
                        <p className="text-sm text-[#FFFEF7] opacity-70">
                          {category.description}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.div>
                ))}

                {/* Special Menu Items */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                  className="pt-6 border-t border-white/20"
                >
                  <div className="space-y-4">
                    <div className="cursor-pointer text-white hover:text-[#FBF8F3] transition-colors p-2">
                      AI Stylist
                    </div>
                    <div className="cursor-pointer text-white hover:text-[#FBF8F3] transition-colors p-2">
                      Blog
                    </div>
                    <div className="cursor-pointer text-white hover:text-[#FBF8F3] transition-colors p-2">
                      Careers
                    </div>
                  </div>
                </motion.div>
              </nav>
            </div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-white/70 text-sm"
            >
              <p>Alpha 1, D 61</p>
              <p>Greater Noida, UP 201301</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Scrollable Right Pane */}
        <div className={`${isLeftPaneFixed ? 'ml-[33.333333%]' : ''} flex-1 overflow-y-auto`}>
          {/* Hero Section */}
          <section className="relative h-screen flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentHeroSlide}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${heroSlides[currentHeroSlide].image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Hero Content */}
            <div className="relative z-10 text-center text-white px-8 max-w-4xl">
              <motion.h1
                key={`title-${currentHeroSlide}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-6xl font-serif mb-4"
              >
                {heroSlides[currentHeroSlide].title}
              </motion.h1>
              <motion.p
                key={`subtitle-${currentHeroSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-2xl mb-6 text-[#D2691E]"
              >
                {heroSlides[currentHeroSlide].subtitle}
              </motion.p>
              <motion.p
                key={`description-${currentHeroSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-xl mb-8 max-w-2xl mx-auto opacity-90"
              >
                {heroSlides[currentHeroSlide].description}
              </motion.p>
              <motion.div
                key={`cta-${currentHeroSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
              >
                <Button 
                  size="lg" 
                  className="bg-[#8B4513] hover:bg-[#A0522D] text-white px-8 py-3 text-lg rounded-full"
                >
                  {heroSlides[currentHeroSlide].cta}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentHeroSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentHeroSlide ? 'bg-[#D2691E]' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </section>

          {/* Why Trending Closet Section */}
          <section className="py-20 px-8 bg-gradient-to-r from-[#FFFEF7] to-[#FBF8F3]">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl font-serif text-[#8B4513] mb-6">Why Trending Closet?</h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Experience the future of fashion with our AI-powered styling platform
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    title: "Virtual Try-On",
                    description: "See how clothes look on you with our advanced AI technology",
                    icon: <Eye className="w-8 h-8" />
                  },
                  {
                    title: "AI Outfit Suggestions",
                    description: "Get personalized recommendations based on your skin tone and body texture",
                    icon: <Star className="w-8 h-8" />
                  },
                  {
                    title: "Occasion-Based Styling",
                    description: "Perfect outfits for every occasion, from casual to formal events",
                    icon: <Heart className="w-8 h-8" />
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-[#8B4513] to-[#D2691E] rounded-full flex items-center justify-center text-white mx-auto mb-6">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-[#8B4513] mb-4">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Featured Products */}
          <section className="py-20 px-8 bg-white">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl font-serif text-[#8B4513] mb-6">Featured Collection</h2>
                <p className="text-lg text-gray-600">Handpicked items just for you</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <EnhancedProductCard
                      product={product}
                      onProductClick={onProductClick}
                      onAddToCart={onAddToCart}
                      onWishlistToggle={onWishlistToggle}
                      isWishlisted={user?.wishlist?.includes(product.id) || false}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Categories Showcase */}
          <section className="py-20 px-8 bg-gradient-to-r from-[#FBF8F3] to-[#FFFEF7]">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl font-serif text-[#8B4513] mb-6">Shop by Category</h2>
                <p className="text-lg text-gray-600">Discover your perfect style</p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {mainCategories.map((category, index) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="group cursor-pointer"
                    onClick={() => onCategoryClick(category.id)}
                  >
                    <Card className="overflow-hidden hover:shadow-2xl transition-all duration-500 group-hover:scale-105">
                      <div className="h-64 bg-gradient-to-br from-[#8B4513] via-[#A0522D] to-[#D2691E] relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center text-white">
                            <h3 className="text-3xl font-serif mb-2">{category.name}</h3>
                            <p className="text-lg opacity-90">{category.description}</p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 px-8 bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl font-serif mb-6">Ready to Transform Your Style?</h2>
                <p className="text-xl mb-8 opacity-90">
                  Join thousands of fashion enthusiasts who trust Trending Closet for their style journey
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="bg-white text-[#8B4513] hover:bg-[#FBF8F3] px-8 py-3 text-lg rounded-full"
                  >
                    Launch Virtual Stylist
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-[#8B4513] px-8 py-3 text-lg rounded-full"
                  >
                    Browse Collection
                  </Button>
                </div>
              </motion.div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}