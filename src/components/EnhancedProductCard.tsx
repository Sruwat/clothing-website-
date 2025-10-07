import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Heart, Eye, Box, ShoppingBag, ChevronLeft, ChevronRight, RotateCcw, Move3D, Scan, Star, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

import { Product } from '../utils/productData';

interface EnhancedProductCardProps {
  product: Product;
  onProductClick: (id: string) => void;
  onAddToCart: (id: string) => void;
  onWishlistToggle: (id: string) => void;
  isWishlisted?: boolean;
}

export function EnhancedProductCard({ product, onProductClick, onAddToCart, onWishlistToggle, isWishlisted }: EnhancedProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [autoSlideInterval, setAutoSlideInterval] = useState<NodeJS.Timeout | null>(null);

  // Get all images for the product
  const allImages = product.images && product.images.length > 0 ? product.images : [product.image];

  // Auto-slide images on hover
  useEffect(() => {
    if (isHovered && allImages.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % allImages.length);
      }, 1500);
      setAutoSlideInterval(interval);
    } else {
      if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        setAutoSlideInterval(null);
      }
    }

    return () => {
      if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
      }
    };
  }, [isHovered, allImages.length]);

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? allImages.length - 1 : prevIndex - 1
    );
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % allImages.length);
  };

  return (
    <motion.div
      whileHover={{ 
        y: -12,
        rotateY: 3,
        rotateX: 2,
        scale: 1.02,
        transition: { 
          type: "spring", 
          stiffness: 300,
          damping: 20
        }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => {
        setIsHovered(false);
        setCurrentImageIndex(0);
      }}
      className="cursor-pointer perspective-1000"
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-700 bg-white group relative">
        <CardContent className="p-0">
          {/* Image Section */}
          <div className="relative overflow-hidden h-64">
            {/* Image Container with Smooth Transitions */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: isHovered ? 1.05 : 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0"
              >
                <ImageWithFallback
                  src={allImages[currentImageIndex]}
                  alt={`${product.name} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  onClick={() => onProductClick(product.id)}
                />
              </motion.div>
            </AnimatePresence>

            {/* Animated Shimmer Effect */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{
                x: isHovered ? '300%' : '-100%',
              }}
              transition={{ 
                duration: 1.2,
                ease: "easeInOut",
                delay: isHovered ? 0.3 : 0
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12"
              style={{ width: '30%' }}
            />

            {/* Navigation Arrows - Only show if multiple images */}
            {allImages.length > 1 && (
              <>
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ 
                    opacity: isHovered ? 1 : 0,
                    x: isHovered ? 0 : -10
                  }}
                  transition={{ duration: 0.3 }}
                  onClick={goToPrevious}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors z-10"
                >
                  <ChevronLeft className="h-4 w-4 text-gray-700" />
                </motion.button>

                <motion.button
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ 
                    opacity: isHovered ? 1 : 0,
                    x: isHovered ? 0 : 10
                  }}
                  transition={{ duration: 0.3 }}
                  onClick={goToNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors z-10"
                >
                  <ChevronRight className="h-4 w-4 text-gray-700" />
                </motion.button>
              </>
            )}

            {/* Image Indicators */}
            {allImages.length > 1 && (
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
                {allImages.map((_, index) => (
                  <motion.div
                    key={index}
                    animate={{
                      backgroundColor: index === currentImageIndex ? '#d4af37' : 'rgba(255, 255, 255, 0.6)',
                      scale: index === currentImageIndex ? 1.2 : 1
                    }}
                    className="w-2 h-2 rounded-full"
                  />
                ))}
              </div>
            )}

            {/* Badges with Enhanced Animations */}
            <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
              {product.isBestSeller && (
                <motion.div
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                >
                  <Badge className="bg-[#d4af37] text-[#4B1E1E] hover:bg-[#d4af37]/90 shadow-lg">
                    Best Seller
                  </Badge>
                </motion.div>
              )}
              {product.isNew && (
                <motion.div
                  initial={{ opacity: 0, scale: 0, rotate: 180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                >
                  <Badge className="bg-green-500 text-white shadow-lg">
                    New
                  </Badge>
                </motion.div>
              )}
              {product.has360View && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.1, rotate: 360 }}
                >
                  <Badge variant="secondary" className="bg-white/90 text-[#4B1E1E] shadow-lg">
                    <Eye className="h-3 w-3 mr-1" />
                    360°
                  </Badge>
                </motion.div>
              )}
              {product.has3DView && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.1, rotateX: 180 }}
                >
                  <Badge variant="secondary" className="bg-white/90 text-[#4B1E1E] shadow-lg">
                    <Box className="h-3 w-3 mr-1" />
                    3D
                  </Badge>
                </motion.div>
              )}
            </div>

            {/* Wishlist button with Enhanced Animation */}
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 400 }}
              whileHover={{ 
                scale: 1.2,
                rotate: isWishlisted ? 0 : 15,
                transition: { type: "spring", stiffness: 400 }
              }}
              whileTap={{ scale: 0.8 }}
              onClick={(e) => {
                e.stopPropagation();
                onWishlistToggle(product.id);
              }}
              className="absolute top-3 right-3 w-9 h-9 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors z-10"
            >
              <Heart 
                className={`h-4 w-4 transition-all duration-300 ${
                  isWishlisted 
                    ? 'text-red-500 fill-red-500 scale-110' 
                    : 'text-gray-600 hover:text-red-500'
                }`} 
              />
            </motion.button>

            {/* Enhanced Hover overlay with Gradient Animation */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 bg-gradient-to-t from-[#4B1E1E]/80 via-[#4B1E1E]/20 to-transparent backdrop-blur-[1px] flex items-center justify-center z-5"
            >
              <motion.div
                initial={{ y: 30, opacity: 0, scale: 0.9 }}
                animate={{ 
                  y: isHovered ? 0 : 30, 
                  opacity: isHovered ? 1 : 0,
                  scale: isHovered ? 1 : 0.9
                }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.1,
                  type: "spring",
                  stiffness: 300
                }}
              >
                <Button
                  size="sm"
                  className="bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E] font-medium shadow-lg backdrop-blur-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(product.id);
                  }}
                >
                  <motion.div
                    whileHover={{ rotate: 15 }}
                    className="flex items-center gap-2"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Cart
                  </motion.div>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Product Info with Enhanced Typography */}
          <motion.div 
            className="p-4" 
            onClick={() => onProductClick(product.id)}
            whileHover={{ backgroundColor: "rgba(212, 175, 55, 0.02)" }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-3">
              <motion.p 
                className="text-xs text-[#d4af37] uppercase tracking-wider mb-2 font-medium"
                whileHover={{ letterSpacing: "0.2em" }}
                transition={{ duration: 0.3 }}
              >
                {product.category}
              </motion.p>
              <motion.h3 
                className="font-medium text-[#4B1E1E] line-clamp-2 group-hover:text-[#d4af37] transition-colors duration-300"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                {product.name}
              </motion.h3>
            </div>

            <div className="flex items-center gap-3">
              <motion.span 
                className="text-lg font-semibold text-[#4B1E1E]"
                whileHover={{ scale: 1.05, color: "#d4af37" }}
                transition={{ duration: 0.2 }}
              >
                ₹{product.price.toLocaleString()}
              </motion.span>
              {product.originalPrice && (
                <>
                  <span className="text-sm text-gray-500 line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                  <motion.span 
                    className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                  </motion.span>
                </>
              )}
            </div>

            {/* Rating and Reviews */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.div
                    key={star}
                    whileHover={{ scale: 1.2, rotate: 72 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span 
                      className={`text-xs ${
                        star <= Math.floor(product.rating) 
                          ? 'text-[#d4af37]' 
                          : 'text-gray-300'
                      }`}
                    >
                      ★
                    </span>
                  </motion.div>
                ))}
              </div>
              <span className="text-xs text-gray-500">
                ({product.reviewCount || product.reviews?.length || 0})
              </span>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}