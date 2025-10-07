import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Flame, Star, ChevronLeft, ChevronRight, Filter, Grid, List } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ProfessionalProductCard } from './ProfessionalProductCard';
import { StaggerContainer, StaggerItem, FadeInSection } from './PageTransition';
import { sampleProducts, User, Product } from '../utils/productData';

interface TrendingProductsSectionProps {
  items?: Product[];
  onProductClick: (productId: string) => void;
  onAddToCart: (productId: string, size?: string, color?: string) => void;
  onWishlistToggle: (productId: string) => void;
  onVirtualTryOn?: (productId: string) => void;
  user?: User | null;
}

export function TrendingProductsSection({ 
  items,
  onProductClick, 
  onAddToCart, 
  onWishlistToggle, 
  onVirtualTryOn,
  user 
}: TrendingProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<'trending' | 'bestsellers' | 'new'>('trending');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('carousel');
  const [autoSlide, setAutoSlide] = useState(true);

  // Choose source products: props.items override sampleProducts
  const sourceProducts = items ?? sampleProducts;

  // Filter products based on active tab
  const getFilteredProducts = () => {
    switch (activeTab) {
      case 'trending':
        return sourceProducts.filter(p => p.isTrending || p.isBestSeller).slice(0, 12);
      case 'bestsellers':
        return sourceProducts.filter(p => p.isBestSeller).slice(0, 12);
      case 'new':
        return sourceProducts.filter(p => p.isNew).slice(0, 12);
      default:
        return sourceProducts.slice(0, 12);
    }
  };

  const filteredProducts = getFilteredProducts();
  const itemsPerSlide = 2;
  const totalSlides = Math.ceil(filteredProducts.length / itemsPerSlide);

  // Auto-slide functionality
  useEffect(() => {
    if (autoSlide && viewMode === 'carousel') {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % totalSlides);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [autoSlide, totalSlides, viewMode]);

  const goToSlide = (slideIndex: number) => {
    setCurrentSlide(slideIndex);
    setAutoSlide(false);
    setTimeout(() => setAutoSlide(true), 10000); // Resume auto-slide after 10 seconds
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setAutoSlide(false);
    setTimeout(() => setAutoSlide(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setAutoSlide(false);
    setTimeout(() => setAutoSlide(true), 10000);
  };

  const tabs = [
    { 
      id: 'trending', 
      label: 'Trending Now', 
      icon: TrendingUp, 
      color: 'from-[#8B4513] to-[#A0522D]',
      count: sourceProducts.filter(p => p.isTrending || p.isBestSeller).length
    },
    { 
      id: 'bestsellers', 
      label: 'Best Sellers', 
      icon: Flame, 
      color: 'from-[#A0522D] to-[#D2691E]',
      count: sourceProducts.filter(p => p.isBestSeller).length
    },
    { 
      id: 'new', 
      label: 'New Arrivals', 
      icon: Star, 
      color: 'from-[#D2691E] to-[#B8860B]',
      count: sourceProducts.filter(p => p.isNew).length
    }
  ] as const;

  return (
    <FadeInSection className="py-16 px-4 md:px-8 bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, #8B4513 25%, transparent 25%), 
                           linear-gradient(-45deg, #8B4513 25%, transparent 25%), 
                           linear-gradient(45deg, transparent 75%, #A0522D 75%), 
                           linear-gradient(-45deg, transparent 75%, #A0522D 75%)`,
          backgroundSize: '30px 30px',
          backgroundPosition: '0 0, 0 15px, 15px -15px, -15px 0px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Flame className="w-8 h-8 text-[#D2691E]" />
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text">
              What's Trending
            </h2>
            <motion.div
              animate={{ rotate: [360, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <TrendingUp className="w-8 h-8 text-[#B8860B]" />
            </motion.div>
          </div>
          <p className="text-[#8B4513]/70 max-w-2xl mx-auto text-lg">
            Discover the hottest fashion trends and must-have pieces that everyone's talking about
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'text-white shadow-lg'
                    : 'text-[#8B4513] bg-white/80 hover:bg-white hover:shadow-md'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className={`absolute inset-0 rounded-full bg-gradient-to-r ${tab.color}`}
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className="w-5 h-5" />
                  {tab.label}
                  <Badge className={`ml-1 ${activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-[#8B4513]/10 text-[#8B4513]'}`}>
                    {tab.count}
                  </Badge>
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* View Mode Toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <Button
            onClick={() => setViewMode('carousel')}
            variant={viewMode === 'carousel' ? 'default' : 'outline'}
            size="sm"
            className={viewMode === 'carousel' ? 'bg-[#8B4513] text-white' : 'border-[#8B4513] text-[#8B4513]'}
          >
            <List className="w-4 h-4 mr-1" />
            Carousel
          </Button>
          <Button
            onClick={() => setViewMode('grid')}
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            className={viewMode === 'grid' ? 'bg-[#8B4513] text-white' : 'border-[#8B4513] text-[#8B4513]'}
          >
            <Grid className="w-4 h-4 mr-1" />
            Grid
          </Button>
        </motion.div>

        {/* Products Display */}
        <AnimatePresence mode="wait">
          {viewMode === 'carousel' ? (
            /* Carousel View */
            <motion.div
              key={`carousel-${activeTab}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* Carousel Container */}
              <div className="overflow-hidden">
                <motion.div
                  className="flex transition-transform duration-500 ease-out"
                  animate={{ x: `-${currentSlide * 100}%` }}
                >
                  {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                    <div key={slideIndex} className="w-full flex-shrink-0">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4">
                        {filteredProducts
                          .slice(slideIndex * itemsPerSlide, (slideIndex + 1) * itemsPerSlide)
                          .map((product, index) => (
                            <motion.div
                              key={product.id}
                              initial={{ opacity: 0, y: 30 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1, duration: 0.6 }}
                            >
                              <ProfessionalProductCard
                                product={product}
                                onProductClick={onProductClick}
                                onAddToCart={onAddToCart}
                                onWishlistToggle={onWishlistToggle}
                                onVirtualTryOn={onVirtualTryOn}
                                isInWishlist={user?.wishlist?.includes(product.id) || false}
                                layout="wide"
                              />
                            </motion.div>
                          ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Carousel Navigation */}
              {totalSlides > 1 && (
                <>
                  <motion.button
                    onClick={prevSlide}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center luxury-shadow hover:shadow-lg transition-all z-10"
                    whileHover={{ scale: 1.1, x: -5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ChevronLeft className="w-6 h-6 text-[#8B4513]" />
                  </motion.button>

                  <motion.button
                    onClick={nextSlide}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center luxury-shadow hover:shadow-lg transition-all z-10"
                    whileHover={{ scale: 1.1, x: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ChevronRight className="w-6 h-6 text-[#8B4513]" />
                  </motion.button>
                </>
              )}

              {/* Slide Indicators */}
              {totalSlides > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  {Array.from({ length: totalSlides }).map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`rounded-full transition-all ${
                        index === currentSlide 
                          ? 'w-8 h-3 bg-[#8B4513]' 
                          : 'w-3 h-3 bg-[#8B4513]/30 hover:bg-[#8B4513]/50'
                      }`}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            /* Grid View */
            <motion.div
              key={`grid-${activeTab}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <StaggerItem key={product.id}>
                    <ProfessionalProductCard
                      product={product}
                      onProductClick={onProductClick}
                      onAddToCart={onAddToCart}
                      onWishlistToggle={onWishlistToggle}
                      onVirtualTryOn={onVirtualTryOn}
                      isInWishlist={user?.wishlist?.includes(product.id) || false}
                      layout="wide"
                    />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Auto-slide Progress Bar (for carousel mode) */}
        {viewMode === 'carousel' && autoSlide && totalSlides > 1 && (
          <motion.div
            className="mt-6 w-full max-w-md mx-auto bg-[#8B4513]/20 rounded-full h-1 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#8B4513] to-[#D2691E]"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ 
                duration: 4, 
                ease: "linear",
                repeat: Infinity 
              }}
            />
          </motion.div>
        )}
      </div>
    </FadeInSection>
  );
}