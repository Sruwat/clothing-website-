import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowRight, Sparkles, Eye, Box, Star, Zap, Crown, Gift } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { EnhancedProductCard } from './EnhancedProductCard';
import { User, getRecommendedProducts, sampleProducts } from '../utils/productData';

interface EnhancedHomePageProps {
  onProductClick: (productId: string) => void;
  onCategoryClick: (category: string) => void;
  user?: User | null;
  onAddToCart: (productId: string) => void;
  onWishlistToggle: (productId: string) => void;
}

export function EnhancedHomePage({ onProductClick, onCategoryClick, user, onAddToCart, onWishlistToggle }: EnhancedHomePageProps) {
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);
  const recommendedProducts = user ? getRecommendedProducts(user.id) : sampleProducts.slice(0, 4);
  
  const heroImages = [
    {
      url: 'https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNzU4NTQyMzQzfDA&ixlib=rb-4.1.0&q=80&w=600',
      title: 'Royal Silk Saree',
      subtitle: 'Elegance Redefined'
    },
    {
      url: 'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBsZWhlbmdhJTIwd2VkZGluZyUyMGRyZXNzfGVufDF8fHx8MTc1ODU0MjMzMnww&ixlib=rb-4.1.0&q=80&w=600',
      title: 'Bridal Lehenga',
      subtitle: 'Dreams Come True'
    },
    {
      url: 'https://images.unsplash.com/photo-1756483560049-e7b2208f99a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBldGhuaWMlMjBqZXdlbHJ5JTIwbmVja2xhY2V8ZW58MXx8fHwxNzU4NTQzMzUyfDA&ixlib=rb-4.1.0&q=80&w=600',
      title: 'Traditional Jewelry',
      subtitle: 'Timeless Beauty'
    }
  ];

  const categories = [
    {
      name: 'Sarees',
      image: 'https://images.unsplash.com/photo-1697657898337-3a9a143f4135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzaWxrJTIwc2FyZWUlMjBlbGVnYW50JTIwZ29sZHxlbnwxfHx8fDE3NTg1NDIzMjl8MA&ixlib=rb-4.1.0&q=80&w=400',
      count: '2,450+ styles',
      color: 'from-red-500 to-pink-500'
    },
    {
      name: 'Lehengas',
      image: 'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBsZWhlbmdhJTIwd2VkZGluZyUyMGRyZXNzfGVufDF8fHx8MTc1ODU0MjMzMnww&ixlib=rb-4.1.0&q=80&w=400',
      count: '1,200+ designs',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      name: 'Kurtis',
      image: 'https://images.unsplash.com/photo-1599584082894-52c6d8fc48c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBrdXJ0aSUyMGV0aG5pYyUyMHdlYXJ8ZW58MXx8fHwxNzU4NTQyMzM1fDA&ixlib=rb-4.1.0&q=80&w=400',
      count: '3,800+ pieces',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Men\'s Ethnic',
      image: 'https://images.unsplash.com/photo-1744551358303-46edae8b374b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBldGhuaWMlMjB3ZWFyJTIwa3VydGF8ZW58MXx8fHwxNzU4NTQyMzQwfDA&ixlib=rb-4.1.0&q=80&w=400',
      count: '950+ items',
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Jewelry',
      image: 'https://images.unsplash.com/photo-1642595990436-04950a0611aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBqZXdlbHJ5JTIwdHJhZGl0aW9uYWwlMjBnb2xkfGVufDF8fHx8MTc1ODUxNTEwNnww&ixlib=rb-4.1.0&q=80&w=400',
      count: '5,600+ pieces',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      name: 'Accessories',
      image: 'https://images.unsplash.com/photo-1642595990436-04950a0611aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBqZXdlbHJ5JTIwdHJhZGl0aW9uYWwlMjBnb2xkfGVufDF8fHx8MTc1ODUxNTEwNnww&ixlib=rb-4.1.0&q=80&w=400',
      count: '2,100+ items',
      color: 'from-pink-500 to-rose-500'
    }
  ];

  // Auto-change hero banner
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF9F6] via-white to-[#FAF9F6]">
      {/* Enhanced Hero Section with Image Overlay Text */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div
            animate={{
              background: [
                'linear-gradient(45deg, #4B1E1E10, #d4af3720)',
                'linear-gradient(135deg, #d4af3720, #4B1E1E10)',
                'linear-gradient(225deg, #4B1E1E10, #d4af3720)',
              ],
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="w-full h-full"
          />
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                opacity: 0,
                scale: 0,
                x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : 100,
                y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : 100,
              }}
              animate={{ 
                opacity: [0, 0.3, 0],
                scale: [0, 1, 0],
                rotate: [0, 360],
                x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : 100,
                y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : 100,
              }}
              transition={{
                duration: Math.random() * 10 + 5,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
              className="absolute w-2 h-2 bg-[#d4af37] rounded-full"
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content - Static Section */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, type: "spring", stiffness: 100 }}
              className="space-y-8"
            >
              {/* Glowing Badge */}
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(212, 175, 55, 0.3)',
                    '0 0 60px rgba(212, 175, 55, 0.8)',
                    '0 0 20px rgba(212, 175, 55, 0.3)',
                  ],
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="inline-flex items-center gap-3 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full border border-[#d4af37]/30"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="h-5 w-5 text-[#d4af37]" />
                </motion.div>
                <span className="text-[#4B1E1E] font-medium">Festive Collection 2024</span>
                <Crown className="h-4 w-4 text-[#d4af37]" />
              </motion.div>

              {/* Main Title with Image Overlay Effect */}
              <div className="relative">
                <motion.h1 
                  className="text-6xl lg:text-8xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#4B1E1E] via-[#d4af37] to-[#4B1E1E] leading-tight"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.3 }}
                >
                  TrendyNaari
                </motion.h1>
                
                {/* Animated Underline */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, delay: 1 }}
                  className="h-1 bg-gradient-to-r from-[#d4af37] to-[#4B1E1E] rounded-full mt-2"
                />
              </div>

              <motion.h2
                className="text-3xl lg:text-5xl font-serif text-[#4B1E1E] leading-tight"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                Where Elegance
                <br />
                <span className="text-[#d4af37] relative">
                  Meets Innovation
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.5, delay: 1.2 }}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4af37] origin-left"
                  />
                </span>
              </motion.h2>

              <motion.p 
                className="text-xl text-gray-600 leading-relaxed max-w-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.9 }}
              >
                Experience the perfect blend of traditional craftsmanship and modern technology with our 360° views and AI-powered styling.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.2 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-[#d4af37] to-[#d4af37]/80 hover:from-[#d4af37]/90 hover:to-[#d4af37]/70 text-[#4B1E1E] font-medium group px-8 py-4 shadow-xl"
                    onClick={() => onCategoryClick('all')}
                  >
                    <span className="mr-2">Explore Collection</span>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="h-5 w-5" />
                    </motion.div>
                  </Button>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-[#4B1E1E] text-[#4B1E1E] hover:bg-[#4B1E1E] hover:text-white px-8 py-4 shadow-xl"
                  >
                    <Zap className="mr-2 h-5 w-5" />
                    AI Styling
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Dynamic Image Section */}
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="relative h-[70vh]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentBannerIndex}
                  initial={{ opacity: 0, scale: 0.8, rotateY: 45 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 1.2, rotateY: -45 }}
                  transition={{ duration: 1, type: "spring", stiffness: 100 }}
                  className="relative h-full"
                >
                  <Card className="overflow-hidden shadow-2xl border-0 bg-white/95 backdrop-blur-sm h-full">
                    <CardContent className="p-0 relative h-full">
                      <ImageWithFallback
                        src={heroImages[currentBannerIndex].url}
                        alt={heroImages[currentBannerIndex].title}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Image Overlay Text */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#4B1E1E]/80 via-transparent to-transparent flex items-end">
                        <motion.div
                          initial={{ opacity: 0, y: 50 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 0.5 }}
                          className="p-8 text-white w-full"
                        >
                          <motion.h3 
                            className="text-3xl font-serif mb-2"
                            animate={{ textShadow: ["0 0 10px rgba(212, 175, 55, 0.5)", "0 0 20px rgba(212, 175, 55, 0.8)", "0 0 10px rgba(212, 175, 55, 0.5)"] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            {heroImages[currentBannerIndex].title}
                          </motion.h3>
                          <p className="text-[#d4af37] text-lg">{heroImages[currentBannerIndex].subtitle}</p>
                        </motion.div>
                      </div>

                      {/* Feature Badges */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 360 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Badge className="bg-[#d4af37] text-[#4B1E1E] shadow-lg">
                            <Eye className="h-3 w-3 mr-1" />
                            360° View
                          </Badge>
                        </motion.div>
                        <motion.div
                          whileHover={{ scale: 1.1, rotateX: 180 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Badge className="bg-[#4B1E1E] text-white shadow-lg">
                            <Box className="h-3 w-3 mr-1" />
                            3D Available
                          </Badge>
                        </motion.div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatePresence>

              {/* Banner Indicators */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                {heroImages.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentBannerIndex(index)}
                    animate={{
                      backgroundColor: index === currentBannerIndex ? '#d4af37' : 'rgba(75, 30, 30, 0.3)',
                      scale: index === currentBannerIndex ? 1.3 : 1
                    }}
                    whileHover={{ scale: 1.2 }}
                    className="w-3 h-3 rounded-full transition-all duration-300"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Categories Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d4af37' fill-opacity='0.1'%3E%3Cpath d='M54.627 0l.83.828-1.415 1.415L51.8 0h2.827zM5.373 0l-.83.828L5.96 2.243L8.2 0H5.373zM48.97 0l3.657 3.657-1.414 1.414L46.143 0h2.828zM11.03 0L7.372 3.657 8.787 5.07 13.857 0H11.03zm32.284 0L49.8 6.485 48.384 7.9l-7.9-7.9h2.83zM16.686 0L10.2 6.485 11.616 7.9l7.9-7.9h-2.83zm20.97 0l9.315 9.314-1.414 1.414L34.242 0h3.414zM22.344 0L13.03 9.314l1.414 1.414L25.758 0h-3.414zM32 0l12.142 12.142-1.414 1.414L30 .828 32 0zM28 0L15.858 12.142l1.414 1.414L30 .83 28 0z'/%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-4"
            >
              <Crown className="h-12 w-12 text-[#d4af37]" />
            </motion.div>
            <h2 className="text-4xl lg:text-6xl font-serif text-[#4B1E1E] mb-6">
              Shop by <span className="text-[#d4af37]">Category</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our curated collections of authentic Indian fashion, designed to make every moment special.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 50, rotateX: 45 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -15,
                  rotateY: 10,
                  transition: { type: "spring", stiffness: 300 }
                }}
                onClick={() => onCategoryClick(category.name.toLowerCase())}
                className="cursor-pointer group"
              >
                <Card className="overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-500 bg-white relative">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden h-40">
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        transition={{ duration: 0.6 }}
                      >
                        <ImageWithFallback
                          src={category.image}
                          alt={category.name}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                      
                      {/* Gradient Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60`} />
                      
                      {/* Animated Border */}
                      <motion.div
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-2 border-2 border-white/50 rounded"
                      />
                    </div>
                    
                    <motion.div 
                      className="p-4 text-center"
                      whileHover={{ backgroundColor: "rgba(212, 175, 55, 0.05)" }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.h3 
                        className="font-medium text-[#4B1E1E] mb-1 group-hover:text-[#d4af37] transition-colors"
                        whileHover={{ scale: 1.05 }}
                      >
                        {category.name}
                      </motion.h3>
                      <motion.p 
                        className="text-xs text-[#d4af37] font-medium"
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {category.count}
                      </motion.p>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-20 bg-gradient-to-r from-white via-[#FAF9F6] to-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Gift className="h-16 w-16 text-[#d4af37]" />
            </motion.div>
            <h2 className="text-4xl lg:text-6xl font-serif text-[#4B1E1E] mb-6">
              Why Choose <span className="text-[#d4af37]">TrendyNaari?</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: Sparkles,
                title: 'Premium Quality Fabrics',
                description: 'Handpicked premium fabrics and materials sourced directly from skilled artisans across India',
                color: 'from-yellow-400 to-orange-500'
              },
              {
                icon: Eye,
                title: 'Authentic Craftsmanship',
                description: 'Every piece showcases traditional Indian artistry with contemporary design elements',
                color: 'from-purple-400 to-pink-500'
              },
              {
                icon: Box,
                title: 'Curated Collections',
                description: 'Thoughtfully curated ethnic wear collections for every occasion and celebration',
                color: 'from-blue-400 to-cyan-500'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.3, duration: 0.8 }}
                whileHover={{ 
                  y: -10,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="text-center group"
              >
                <motion.div 
                  className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${feature.color} rounded-full mb-6 shadow-xl`}
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.1
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon className="h-10 w-10 text-white" />
                </motion.div>
                <motion.h3 
                  className="text-2xl font-serif text-[#4B1E1E] mb-4 group-hover:text-[#d4af37] transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  {feature.title}
                </motion.h3>
                <motion.p 
                  className="text-gray-600 text-lg leading-relaxed"
                  whileHover={{ color: "#4B1E1E" }}
                  transition={{ duration: 0.3 }}
                >
                  {feature.description}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommendations Section */}
      {user && (
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-center mb-16"
            >
              <div className="flex items-center justify-center gap-3 mb-6">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="h-8 w-8 text-[#d4af37]" />
                </motion.div>
                <h2 className="text-4xl font-serif text-[#4B1E1E]">Curated For You</h2>
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Star className="h-8 w-8 text-[#d4af37]" />
                </motion.div>
              </div>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                AI-powered recommendations based on your style preferences and browsing history
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {recommendedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 50, rotateX: 30 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.2, 
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100
                  }}
                >
                  <EnhancedProductCard
                    product={product}
                    onProductClick={onProductClick}
                    onAddToCart={onAddToCart}
                    onWishlistToggle={onWishlistToggle}
                    isWishlisted={user?.wishlist?.includes(product.id)}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trending Products with Enhanced Animation */}
      <section className="py-20 bg-gradient-to-br from-[#FAF9F6] to-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center mb-16"
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Zap className="h-16 w-16 text-[#d4af37]" />
            </motion.div>
            <h2 className="text-4xl lg:text-6xl font-serif text-[#4B1E1E] mb-6">
              <span className="text-[#d4af37]">Trending</span> Now
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover what's popular among fashion-forward customers this season
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sampleProducts.filter(p => p.isBestSeller || p.isNew).slice(0, 4).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50, rotateY: 45 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.15, 
                  duration: 0.8,
                  type: "spring",
                  stiffness: 120
                }}
              >
                <EnhancedProductCard
                  product={product}
                  onProductClick={onProductClick}
                  onAddToCart={onAddToCart}
                  onWishlistToggle={onWishlistToggle}
                  isWishlisted={user?.wishlist?.includes(product.id)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}