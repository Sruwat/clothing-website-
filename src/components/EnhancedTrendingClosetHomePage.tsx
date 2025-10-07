import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Star, Heart, ShoppingBag, Eye, Play, ArrowRight, Crown, Sparkles, TrendingUp, Zap, Award, Gift } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Advanced3DProductCard } from './Advanced3DProductCard';
import { TrendingProductsSection } from './TrendingProductsSection';
import { PageTransition, FadeInSection, StaggerContainer, StaggerItem } from './PageTransition';
import { sampleProducts, mainCategories, User } from '../utils/productData';

interface EnhancedTrendingClosetHomePageProps {
  onProductClick: (productId: string) => void;
  onCategoryClick: (category: string) => void;
  user?: User | null;
  onAddToCart: (productId: string, size?: string, color?: string) => void;
  onWishlistToggle: (productId: string) => void;
  onVirtualTryOn?: (productId: string) => void;
}

export function EnhancedTrendingClosetHomePage({
  onProductClick,
  onCategoryClick,
  user,
  onAddToCart,
  onWishlistToggle,
  onVirtualTryOn
}: EnhancedTrendingClosetHomePageProps) {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  const heroSlides = [
    {
      title: "Trending Closet",
      subtitle: "Where Heritage Meets Innovation",
      description: "Discover your perfect style with AI-powered fashion recommendations and authentic Indian craftsmanship",
      image: "https://images.unsplash.com/photo-1756483523684-392e77bc7741?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBldGhuaWMlMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nJTIwY3VsdHVyYWwlMjBoZXJpdGFnZXxlbnwxfHx8fDE3NTg3OTQxMDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      cta: "Explore Collection"
    },
    {
      title: "Ethnic Elegance",
      subtitle: "Traditional Craftsmanship, Modern Style",
      description: "Experience the beauty of Indian heritage with exquisite sarees, lehengas, and ethnic wear",
      image: "https://images.unsplash.com/photo-1756483502816-d7d3547980ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzYXJlZSUyMGZhc2hpb24lMjBtb2RlbCUyMGVsZWdhbnR8ZW58MXx8fHwxNzU4Nzk0MTExfDA&ixlib=rb-4.1.0&q=80&w=1080",
      cta: "Shop Ethnic Wear"
    },
    {
      title: "AI-Powered Styling",
      subtitle: "Virtual Try-On Experience",
      description: "See how you look in any outfit with our revolutionary 360° virtual try-on technology",
      image: "https://images.unsplash.com/photo-1641755322620-b99e9132fceb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB3ZWRkaW5nJTIwbGVoZW5nYSUyMHRyYWRpdGlvbmFsJTIwY2VyZW1vbnl8ZW58MXx8fHwxNzU4Nzk0MTE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      cta: "Explore Collection"
    }
  ];

  const aiFeatures = [
    {
      icon: Sparkles,
      title: "AI Stylist",
      description: "Get personalized outfit recommendations",
      color: "from-[#8B4513] to-[#A0522D]"
    },
    {
      icon: Eye,
      title: "Virtual Try-On",
      description: "See how clothes look on you",
      color: "from-[#A0522D] to-[#D2691E]"
    },
    {
      icon: Zap,
      title: "Smart Matching",
      description: "Find perfect combinations",
      color: "from-[#D2691E] to-[#B8860B]"
    },
    {
      icon: Award,
      title: "Style Score",
      description: "Rate and improve your style",
      color: "from-[#B8860B] to-[#8B4513]"
    }
  ];

  const featuredProducts = sampleProducts.slice(0, 8);
  const trendingProducts = sampleProducts.slice(8, 16);
  const newArrivals = sampleProducts.slice(16, 24);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3]">
        
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHeroSlide}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(135deg, rgba(139, 69, 19, 0.6) 0%, rgba(160, 82, 45, 0.4) 50%, rgba(210, 105, 30, 0.6) 100%), url('${heroSlides[currentHeroSlide].image}')`
              }}
            />
          </AnimatePresence>

          {/* Floating decorative elements */}
          <motion.div
            className="absolute top-20 left-20 w-4 h-4 bg-[#D2691E] rounded-full opacity-60"
            animate={{ 
              y: [0, -20, 0],
              scale: [1, 1.2, 1],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-32 right-32 w-6 h-6 bg-[#B8860B] rounded-full opacity-40"
            animate={{ 
              x: [0, 20, 0],
              rotate: [0, 180, 360],
              opacity: [0.4, 0.8, 0.4]
            }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          
          <div className="relative z-10 text-center text-white px-8 max-w-6xl mx-auto">
            <motion.div
              className="flex items-center justify-center gap-4 mb-8"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <Crown className="w-12 h-12 text-[#D2691E]" />
              <div className="h-px w-16 bg-gradient-to-r from-transparent via-[#D2691E] to-transparent" />
              <Sparkles className="w-8 h-8 text-[#B8860B]" />
              <div className="h-px w-16 bg-gradient-to-r from-transparent via-[#D2691E] to-transparent" />
              <Crown className="w-12 h-12 text-[#D2691E]" />
            </motion.div>

            <motion.h1
              key={`title-${currentHeroSlide}`}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.4, duration: 1, ease: [0.23, 1, 0.32, 1] }}
              className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-[#FBF8F3] to-white bg-clip-text text-transparent leading-tight"
            >
              {heroSlides[currentHeroSlide].title}
            </motion.h1>
            
            <motion.p
              key={`subtitle-${currentHeroSlide}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-2xl md:text-3xl mb-8 text-[#D2691E] font-semibold flex items-center justify-center gap-2"
            >
              {heroSlides[currentHeroSlide].subtitle}
              <TrendingUp className="w-6 h-6 md:w-8 md:h-8" />
            </motion.p>
            
            <motion.p
              key={`description-${currentHeroSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg md:text-xl mb-12 max-w-3xl mx-auto opacity-90 leading-relaxed"
            >
              {heroSlides[currentHeroSlide].description}
            </motion.p>
            
            <motion.div
              key={`cta-${currentHeroSlide}`}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1, duration: 0.8, type: "spring" }}
            >
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] hover:from-[#A0522D] hover:to-[#D2691E] text-white px-8 md:px-12 py-3 md:py-4 text-base md:text-lg rounded-full premium-btn luxury-shadow transform hover:scale-105 transition-all duration-300"
              >
                {heroSlides[currentHeroSlide].cta}
                <ArrowRight className="ml-2 md:ml-3 w-5 h-5 md:w-6 md:h-6" />
              </Button>
            </motion.div>
          </div>

          {/* Enhanced Slide Indicators */}
          <motion.div 
            className="absolute bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2 flex space-x-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            {heroSlides.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentHeroSlide(index)}
                className={`relative overflow-hidden rounded-full transition-all duration-300 ${
                  index === currentHeroSlide ? 'w-12 h-4 bg-[#D2691E]' : 'w-4 h-4 bg-white/50 hover:bg-white/70'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                {index === currentHeroSlide && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#D2691E] to-[#B8860B]"
                    initial={{ x: '-100%' }}
                    animate={{ x: '0%' }}
                    transition={{ duration: 0.5 }}
                  />
                )}
              </motion.button>
            ))}
          </motion.div>
        </section>

        {/* AI Features Section */}
        <FadeInSection className="py-16 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                AI-Powered Fashion Experience
              </h2>
              <p className="text-[#8B4513]/70 max-w-2xl mx-auto text-lg">
                Experience the future of fashion with our cutting-edge AI technology
              </p>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {aiFeatures.map((feature, index) => (
                <StaggerItem key={feature.title}>
                  <motion.div
                    className="luxury-card bg-white/80 backdrop-blur-sm rounded-2xl p-8 text-center relative overflow-hidden group cursor-pointer"
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    
                    <motion.div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${feature.color} mb-6 relative overflow-hidden`}
                      whileHover={{ scale: 1.1, rotate: 10 }}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                        initial={{ x: -100 }}
                        animate={{ x: 100 }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      />
                    </motion.div>
                    
                    <h3 className="text-xl font-semibold text-[#8B4513] mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-[#8B4513]/70">
                      {feature.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeInSection>

        {/* Categories Section */}
        <FadeInSection className="py-16 px-4 md:px-8 bg-gradient-to-r from-[#FBF8F3] to-[#FFFEF7]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                Shop by Category
              </h2>
              <p className="text-[#8B4513]/70 max-w-2xl mx-auto text-lg">
                Discover our curated collections across all fashion categories
              </p>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {mainCategories.map((category) => (
                <StaggerItem key={category.id}>
                  <motion.div
                    onClick={() => onCategoryClick(category.id)}
                    className="luxury-card group cursor-pointer relative overflow-hidden rounded-2xl h-80"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ 
                        backgroundImage: `linear-gradient(rgba(139, 69, 19, 0.4), rgba(139, 69, 19, 0.6)), url('${category.image}')` 
                      }}
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    <div className="relative z-10 h-full flex flex-col justify-end p-8 text-white">
                      <motion.div
                        className="transform transition-transform duration-300 group-hover:-translate-y-2"
                      >
                        <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                        <p className="text-white/90 mb-4">{category.description}</p>
                        <Button
                          variant="outline"
                          className="border-white text-white hover:bg-white hover:text-[#8B4513] transition-all duration-300"
                        >
                          Explore {category.name}
                          <ChevronRight className="ml-2 w-4 h-4" />
                        </Button>
                      </motion.div>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeInSection>

        {/* Trending Products Section */}
        <TrendingProductsSection
          onProductClick={onProductClick}
          onAddToCart={onAddToCart}
          onWishlistToggle={onWishlistToggle}
          onVirtualTryOn={onVirtualTryOn}
          user={user}
        />

        {/* Featured Products */}
        <FadeInSection className="py-16 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                Featured Products
              </h2>
              <p className="text-[#8B4513]/70 max-w-2xl mx-auto text-lg">
                Handpicked selections from our luxury collection
              </p>
            </div>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <StaggerItem key={product.id}>
                  <Advanced3DProductCard
                    product={product}
                    onProductClick={onProductClick}
                    onAddToCart={onAddToCart}
                    onWishlistToggle={onWishlistToggle}
                    onVirtualTryOn={onVirtualTryOn}
                    isInWishlist={user?.wishlist?.includes(product.id) || false}
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeInSection>

        {/* Newsletter Section */}
        <FadeInSection className="py-16 px-4 md:px-8 bg-gradient-to-r from-[#8B4513] to-[#A0522D]">
          <div className="max-w-4xl mx-auto text-center text-white">
            <Crown className="w-16 h-16 mx-auto mb-6 text-[#D2691E]" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Join the Trending Closet Community
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Get exclusive access to new collections, styling tips, and special offers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-full text-[#8B4513] placeholder-[#8B4513]/50 border-0 focus:ring-2 focus:ring-[#D2691E]"
              />
              <Button className="bg-[#D2691E] hover:bg-[#B8860B] text-white px-8 py-3 rounded-full">
                Subscribe
              </Button>
            </div>
          </div>
        </FadeInSection>
      </div>
    </PageTransition>
  );
}