import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Star, Heart, ShoppingBag, Eye, Play, ArrowRight, Crown, Sparkles, TrendingUp, Zap, Award, Gift, ChevronLeft, Volume2, VolumeX, Gem } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ProfessionalProductCard } from './ProfessionalProductCard';
import { TrendingProductsSection } from './TrendingProductsSection';
import { PageTransition, FadeInSection, StaggerContainer, StaggerItem } from './PageTransition';
import { sampleProducts, mainCategories, User } from '../utils/productData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface UltraLuxuryHomePageProps {
  onProductClick: (productId: string) => void;
  onCategoryClick: (category: string) => void;
  user?: User | null;
  onAddToCart: (productId: string, size?: string, color?: string) => void;
  onWishlistToggle: (productId: string) => void;
  onVirtualTryOn?: (productId: string) => void;
}

export function UltraLuxuryHomePage({
  onProductClick,
  onCategoryClick,
  user,
  onAddToCart,
  onWishlistToggle,
  onVirtualTryOn
}: UltraLuxuryHomePageProps) {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  // Royal Indian Ethnic Heritage Banner Images
  const ethnicBanners = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1730611500126-82bc3167c1e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjByb3lhbCUyMGV0aG5pYyUyMGRyZXNzJTIwdHJhZGl0aW9uYWwlMjBzYXJlZXxlbnwxfHx8fDE3NTg4ODM4ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Royal Heritage Sarees',
      subtitle: 'Regal Elegance Redefined',
      description: 'Exquisite handwoven sarees fit for royalty, featuring intricate gold work and timeless artistry',
      cta: 'Explore Royal Collection',
      gradient: 'from-amber-900/80 via-orange-800/60 to-red-900/80'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1742891598354-a67c04ffaa62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBicmlkYWwlMjBsZWhlbmdhJTIwcm95YWwlMjB3ZWRkaW5nfGVufDF8fHx8MTc1ODg4Mzg4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Maharani Bridal Lehengas',
      subtitle: 'Queens of Tomorrow',
      description: 'Breathtaking bridal lehengas that make every bride feel like a queen on her special day',
      cta: 'Shop Bridal Collection',
      gradient: 'from-purple-900/80 via-pink-800/60 to-red-900/80'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1681141190048-b3f4b9ab3b5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYWhhcmFqYSUyMHJveWFsJTIwYXR0aXJlJTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzU4ODgzODk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Maharaja Royal Attire',
      subtitle: 'Kings of Style',
      description: 'Traditional menswear inspired by Indian royalty, perfect for weddings and ceremonies',
      cta: 'Discover Men\'s Royal',
      gradient: 'from-rose-900/80 via-pink-800/60 to-orange-900/80'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1653227907864-560dce4c252d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMGpld2VscnklMjBhY2Nlc3NvcmllcyUyMHJveWFsfGVufDF8fHx8MTc1ODg4Mzg5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Royal Jewelry Treasury',
      subtitle: 'Crown Jewels Collection',
      description: 'Authentic traditional jewelry that adds the perfect royal touch to your ethnic ensemble',
      cta: 'Jewelry Treasures',
      gradient: 'from-yellow-900/80 via-amber-800/60 to-orange-900/80'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1696952445029-aacae382b46c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBldGhuaWMlMjBmb290d2VhciUyMHRyYWRpdGlvbmFsJTIwc2hvZXN8ZW58MXx8fHwxNzU4ODgzODk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Royal Footwear Collection',
      subtitle: 'Steps of Royalty',
      description: 'Traditional footwear crafted with royal elegance for special occasions and celebrations',
      cta: 'Royal Footwear',
      gradient: 'from-indigo-900/80 via-purple-800/60 to-pink-900/80'
    }
  ];

  // Auto-advance hero slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % ethnicBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [ethnicBanners.length]);

  const nextSlide = () => {
    setCurrentHeroSlide((prev) => (prev + 1) % ethnicBanners.length);
  };

  const prevSlide = () => {
    setCurrentHeroSlide((prev) => (prev - 1 + ethnicBanners.length) % ethnicBanners.length);
  };

  const featuredProducts = sampleProducts.filter(p => p.isBestSeller).slice(0, 6);
  const newArrivals = sampleProducts.filter(p => p.isNew).slice(0, 4);
  const trendingProducts = sampleProducts.slice(0, 8);

  return (
    <PageTransition>
      <div className="min-h-screen">
        {/* Floating Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <motion.div
            className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-[#8B4513]/5 to-[#D2691E]/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 20, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-[#A0522D]/5 to-[#B8860B]/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, -180, -360]
            }}
            transition={{ duration: 25, repeat: Infinity }}
          />
        </div>

        {/* Hero Section with Ethnic Banners */}
        <section className="relative h-screen overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHeroSlide}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div className="relative w-full h-full">
                <ImageWithFallback
                  src={ethnicBanners[currentHeroSlide].image}
                  alt={ethnicBanners[currentHeroSlide].title}
                  className="w-full h-full object-cover"
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-r ${ethnicBanners[currentHeroSlide].gradient}`} />
                
                {/* Floating Patterns */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-20 left-20 w-32 h-32 border-2 border-white/30 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
                  <div className="absolute bottom-32 right-32 w-24 h-24 border border-white/20 rotate-45" />
                  <div className="absolute top-1/3 right-20 w-16 h-16 border-2 border-white/25 rounded-full animate-pulse" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center text-center text-white z-10">
                  <div className="max-w-4xl mx-auto px-6">
                    <motion.div
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                      className="space-y-6"
                    >
                      <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30"
                      >
                        <Crown className="w-5 h-5 mr-2 text-yellow-300" />
                        <span className="font-medium">{ethnicBanners[currentHeroSlide].subtitle}</span>
                      </motion.div>

                      <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold leading-tight"
                      >
                        {ethnicBanners[currentHeroSlide].title}
                      </motion.h1>

                      <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed"
                      >
                        {ethnicBanners[currentHeroSlide].description}
                      </motion.p>

                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
                      >
                        <Button
                          size="lg"
                          onClick={() => onCategoryClick('Women Ethnic')}
                          className="bg-white text-[#8B4513] hover:bg-white/90 px-8 py-4 text-lg font-semibold rounded-full premium-btn"
                        >
                          {ethnicBanners[currentHeroSlide].cta}
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                        
                        <Button
                          size="lg"
                          variant="outline"
                          className="border-white text-white hover:bg-white hover:text-[#8B4513] px-8 py-4 text-lg rounded-full backdrop-blur-md"
                        >
                          <Play className="w-5 h-5 mr-2" />
                          Watch Collection
                        </Button>
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute inset-y-0 left-0 flex items-center">
            <motion.button
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevSlide}
              className="ml-6 w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all border border-white/30"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
          </div>
          
          <div className="absolute inset-y-0 right-0 flex items-center">
            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextSlide}
              className="mr-6 w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all border border-white/30"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
            {ethnicBanners.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentHeroSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentHeroSlide 
                    ? 'bg-white shadow-lg' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-6 left-6 text-white/70"
          >
            <div className="flex flex-col items-center space-y-2">
              <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-1 h-1 bg-white/70 rounded-full mt-2"
                />
              </div>
              <span className="text-xs font-medium">Scroll</span>
            </div>
          </motion.div>
        </section>

        {/* Enhanced Category Section */}
        <FadeInSection className="py-20 bg-gradient-to-br from-[#FBF8F3] to-[#FFFEF7]">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white rounded-full mb-6"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                <span className="font-medium">Shop by Categories</span>
              </motion.div>
              
              <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
                Discover Your Style
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                From traditional ethnic wear to contemporary fashion, find everything that defines your unique style
              </p>
            </motion.div>

            {/* Enhanced Style Categories */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  id: 'attire',
                  name: 'Royal Attire',
                  description: 'Discover the grandeur of traditional Indian clothing, from elegant sarees to majestic lehengas',
                  image: 'https://images.unsplash.com/photo-1730611500126-82bc3167c1e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjByb3lhbCUyMGV0aG5pYyUyMGRyZXNzJTIwdHJhZGl0aW9uYWwlMjBzYXJlZXxlbnwxfHx8fDE3NTg4ODM4ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                  gradient: 'from-purple-900/80 via-pink-800/60 to-red-900/80',
                  icon: <Crown className="w-6 h-6" />,
                  categoryId: 'Attire'
                },
                {
                  id: 'accessories',
                  name: 'Precious Accessories',
                  description: 'Exquisite jewelry and accessories that complete your royal ensemble with authentic craftsmanship',
                  image: 'https://images.unsplash.com/photo-1653227907864-560dce4c252d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0cmFkaXRpb25hbCUyMGpld2VscnklMjBhY2Nlc3NvcmllcyUyMHJveWFsfGVufDF8fHx8MTc1ODg4Mzg5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                  gradient: 'from-yellow-900/80 via-amber-800/60 to-orange-900/80',
                  icon: <Gem className="w-6 h-6" />,
                  categoryId: 'Accessories'
                },
                {
                  id: 'footwear',
                  name: 'Royal Footwear',
                  description: 'Traditional footwear crafted with royal elegance for every special occasion and celebration',
                  image: 'https://images.unsplash.com/photo-1696952445029-aacae382b46c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBldGhuaWMlMjBmb290d2VhciUyMHRyYWRpdGlvbmFsJTIwc2hvZXN8ZW58MXx8fHwxNzU4ODgzODk1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
                  gradient: 'from-indigo-900/80 via-purple-800/60 to-pink-900/80',
                  icon: <Star className="w-6 h-6" />,
                  categoryId: 'Footwear'
                }
              ].map((category, index) => (
                <StaggerItem key={category.id}>
                  <motion.div
                    whileHover={{ y: -10, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <Card 
                      className="overflow-hidden cursor-pointer group luxury-shadow hover:shadow-2xl transition-all duration-700 bg-gradient-to-br from-white to-[#FBF8F3]/50 border-0 relative"
                      onClick={() => onCategoryClick(category.categoryId)}
                    >
                      <CardContent className="p-0">
                        <div className="relative h-80 overflow-hidden">
                          {/* Animated Background Pattern */}
                          <motion.div
                            className="absolute inset-0 opacity-5"
                            animate={{ 
                              backgroundPosition: ['0% 0%', '100% 100%'],
                            }}
                            transition={{ 
                              duration: 20, 
                              repeat: Infinity,
                              repeatType: 'reverse' 
                            }}
                            style={{
                              backgroundImage: `radial-gradient(circle, rgba(139, 69, 19, 0.3) 1px, transparent 1px)`,
                              backgroundSize: '20px 20px'
                            }}
                          />

                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.7 }}
                            className="w-full h-full"
                          >
                            <ImageWithFallback
                              src={category.image}
                              alt={category.name}
                              className="w-full h-full object-cover"
                            />
                          </motion.div>
                          
                          {/* Gradient Overlay */}
                          <div className={`absolute inset-0 bg-gradient-to-t ${category.gradient} group-hover:opacity-90 transition-all duration-500`} />
                          
                          {/* Floating Royal Elements */}
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            <motion.div
                              className="absolute top-4 right-4 text-white/30"
                              animate={{ 
                                rotate: [0, 360],
                                scale: [1, 1.2, 1]
                              }}
                              transition={{ 
                                duration: 8, 
                                repeat: Infinity,
                                ease: "linear"
                              }}
                            >
                              {category.icon}
                            </motion.div>
                            
                            <motion.div
                              className="absolute bottom-20 left-4 w-3 h-3 bg-white/20 rounded-full"
                              animate={{ 
                                y: [0, -20, 0],
                                opacity: [0.2, 0.6, 0.2]
                              }}
                              transition={{ 
                                duration: 3, 
                                repeat: Infinity,
                                delay: index * 0.5
                              }}
                            />
                            
                            <motion.div
                              className="absolute top-1/3 left-1/4 w-2 h-2 bg-yellow-300/30 rounded-full"
                              animate={{ 
                                scale: [0.5, 1.5, 0.5],
                                opacity: [0.3, 0.8, 0.3]
                              }}
                              transition={{ 
                                duration: 4, 
                                repeat: Infinity,
                                delay: index * 0.3
                              }}
                            />
                          </div>
                          
                          {/* Premium Shimmer Effect */}
                          <motion.div
                            initial={{ x: '-100%' }}
                            whileHover={{ x: '300%' }}
                            transition={{ duration: 1.5 }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12"
                            style={{ width: '25%' }}
                          />

                          {/* Content */}
                          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                            <motion.div
                              initial={{ y: 20, opacity: 0 }}
                              whileInView={{ y: 0, opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: index * 0.1, duration: 0.6 }}
                            >
                              <div className="flex items-center gap-3 mb-2">
                                <motion.div
                                  whileHover={{ rotate: 360 }}
                                  transition={{ duration: 0.6 }}
                                  className="text-yellow-300"
                                >
                                  {category.icon}
                                </motion.div>
                                <h3 className="text-2xl font-bold group-hover:text-yellow-300 transition-colors">
                                  {category.name}
                                </h3>
                              </div>
                              <p className="text-white/90 mb-4 text-sm leading-relaxed">
                                {category.description}
                              </p>
                              <motion.div 
                                className="flex items-center text-yellow-300 group-hover:text-white transition-colors"
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.3 }}
                              >
                                <span className="font-medium">Explore Royal Collection</span>
                                <motion.div
                                  animate={{ x: [0, 5, 0] }}
                                  transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                  <ArrowRight className="w-4 h-4 ml-2" />
                                </motion.div>
                              </motion.div>
                            </motion.div>
                          </div>

                          {/* Corner Decoration */}
                          <div className="absolute top-0 left-0 w-16 h-16 opacity-20">
                            <div className="absolute top-2 left-2 w-2 h-2 bg-yellow-300 rounded-full"></div>
                            <div className="absolute top-2 left-6 w-1 h-1 bg-white rounded-full"></div>
                            <div className="absolute top-6 left-2 w-1 h-1 bg-white rounded-full"></div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeInSection>

        {/* Featured Products Section */}
        <FadeInSection className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white rounded-full mb-6"
              >
                <Award className="w-5 h-5 mr-2" />
                <span className="font-medium">Best Sellers</span>
              </motion.div>
              
              <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
                Customer Favorites
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Discover the most loved pieces from our collection, chosen by our community
              </p>
            </motion.div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product, index) => (
                <StaggerItem key={product.id}>
                  <ProfessionalProductCard
                    product={product}
                    onProductClick={onProductClick}
                    onAddToCart={onAddToCart}
                    onWishlistToggle={onWishlistToggle}
                    onVirtualTryOn={onVirtualTryOn}
                    isInWishlist={user?.wishlist?.includes(product.id)}
                    layout="grid"
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeInSection>

        {/* New Arrivals Section */}
        <FadeInSection className="py-20 bg-gradient-to-br from-[#FBF8F3] to-[#FFFEF7]">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <motion.div
                initial={{ scale: 0.9 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full mb-6"
              >
                <Zap className="w-5 h-5 mr-2" />
                <span className="font-medium">New Arrivals</span>
              </motion.div>
              
              <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
                Fresh from the Runway
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Be the first to style the latest additions to our collection
              </p>
            </motion.div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.map((product, index) => (
                <StaggerItem key={product.id}>
                  <ProfessionalProductCard
                    product={product}
                    onProductClick={onProductClick}
                    onAddToCart={onAddToCart}
                    onWishlistToggle={onWishlistToggle}
                    onVirtualTryOn={onVirtualTryOn}
                    isInWishlist={user?.wishlist?.includes(product.id)}
                    layout="grid"
                  />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeInSection>

        {/* Trending Products Section */}
        <TrendingProductsSection
          items={trendingProducts}
          onProductClick={onProductClick}
          onAddToCart={onAddToCart}
          onWishlistToggle={onWishlistToggle}
          onVirtualTryOn={onVirtualTryOn}
          user={user}
        />

        {/* Brand Promise Section */}
        <FadeInSection className="py-20 bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                The Trending Closet Promise
              </h2>
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                Where tradition meets innovation, and every piece tells a story of craftsmanship and elegance
              </p>
            </motion.div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                {
                  icon: Crown,
                  title: 'Premium Quality',
                  description: 'Handpicked fabrics and materials for the finest experience'
                },
                {
                  icon: Zap,
                  title: 'Fast Delivery',
                  description: 'Quick and secure shipping to your doorstep'
                },
                {
                  icon: Heart,
                  title: 'Customer Love',
                  description: '50,000+ happy customers trust our quality'
                },
                {
                  icon: Award,
                  title: 'Authenticity',
                  description: '100% genuine products with quality guarantee'
                }
              ].map((feature, index) => (
                <StaggerItem key={feature.title}>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="text-center group"
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-20 h-20 mx-auto mb-6 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all"
                    >
                      <feature.icon className="w-10 h-10 text-yellow-300" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-yellow-300 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-white/80 leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeInSection>
      </div>
    </PageTransition>
  );
}