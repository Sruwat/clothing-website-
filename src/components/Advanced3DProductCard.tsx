import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Heart, 
  Eye, 
  ShoppingBag, 
  ChevronLeft, 
  ChevronRight, 
  RotateCcw, 
  Move3D, 
  Scan, 
  Star, 
  Sparkles,
  Play,
  Pause,
  RotateCw,
  Maximize2,
  Camera
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product } from '../utils/productData';

interface Advanced3DProductCardProps {
  product: Product;
  onProductClick: (id: string) => void;
  onAddToCart: (id: string) => void;
  onWishlistToggle: (id: string) => void;
  onVirtualTryOn?: (id: string) => void;
  isInWishlist?: boolean;
}

export function Advanced3DProductCard({ 
  product, 
  onProductClick, 
  onAddToCart, 
  onWishlistToggle, 
  onVirtualTryOn,
  isInWishlist = false 
}: Advanced3DProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [is3DMode, setIs3DMode] = useState(false);
  const [isRotating, setIsRotating] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [autoSlideInterval, setAutoSlideInterval] = useState<NodeJS.Timeout | null>(null);

  // Get all images for the product (including potential 360-degree images)
  const allImages = product.images && product.images.length > 0 ? product.images : [product.image];

  // Auto-slide images on hover
  useEffect(() => {
    if (isHovered && allImages.length > 1 && !is3DMode) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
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
  }, [isHovered, allImages.length, is3DMode]);

  // 3D rotation animation
  useEffect(() => {
    let rotationInterval: NodeJS.Timeout | null = null;
    
    if (isRotating && is3DMode) {
      rotationInterval = setInterval(() => {
        setRotationAngle(prev => (prev + 5) % 360);
      }, 50);
    }

    return () => {
      if (rotationInterval) {
        clearInterval(rotationInterval);
      }
    };
  }, [isRotating, is3DMode]);

  const goToPrevious = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    onWishlistToggle(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product.id);
  };

  const handleVirtualTryOn = (e: React.MouseEvent) => {
    e.stopPropagation();
    onVirtualTryOn?.(product.id);
  };

  const toggle3DMode = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIs3DMode(!is3DMode);
    setIsRotating(false);
    setRotationAngle(0);
  };

  const toggleRotation = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsRotating(!isRotating);
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 30,
        layout: { duration: 0.3 }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => {
        setIsHovered(false);
        setCurrentImageIndex(0);
      }}
      className="cursor-pointer group"
      style={{ perspective: '1000px' }}
    >
      <Card className="overflow-hidden border-0 luxury-shadow hover:shadow-2xl transition-all duration-700 bg-white/95 backdrop-blur-sm relative">
        <CardContent className="p-0">
          {/* Enhanced Image Section */}
          <div className="relative overflow-hidden h-72">
            {/* Main Image with 3D Transform */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentImageIndex}-${is3DMode}`}
                initial={{ opacity: 0, scale: 1.1, rotateY: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: isHovered ? 1.05 : 1,
                  rotateY: is3DMode ? rotationAngle : 0,
                  rotateX: is3DMode ? (isHovered ? 5 : 0) : 0
                }}
                exit={{ opacity: 0, scale: 0.9, rotateY: is3DMode ? rotationAngle + 180 : 0 }}
                transition={{ 
                  duration: is3DMode ? 0.1 : 0.6,
                  ease: "easeInOut"
                }}
                className="absolute inset-0"
                style={{ 
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'center center'
                }}
              >
                <ImageWithFallback
                  src={allImages[currentImageIndex]}
                  alt={`${product.name} - View ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                  onClick={() => onProductClick(product.id)}
                />

                {/* 3D Overlay Effects */}
                {is3DMode && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20 pointer-events-none" />
                    <motion.div
                      className="absolute inset-0 border-2 border-blue-400/50 rounded-lg"
                      animate={{ 
                        boxShadow: [
                          '0 0 20px rgba(59, 130, 246, 0.3)',
                          '0 0 40px rgba(147, 51, 234, 0.3)',
                          '0 0 20px rgba(59, 130, 246, 0.3)'
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Premium Shimmer Effect */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{
                x: isHovered ? '300%' : '-100%',
              }}
              transition={{ 
                duration: 1.5,
                ease: "easeInOut",
                delay: isHovered ? 0.2 : 0
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 pointer-events-none"
              style={{ width: '30%' }}
            />

            {/* Enhanced Navigation Controls */}
            {allImages.length > 1 && !is3DMode && (
              <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
                <motion.button
                  initial={{ opacity: 0, x: -20, scale: 0.8 }}
                  animate={{ 
                    opacity: isHovered ? 1 : 0,
                    x: isHovered ? 0 : -20,
                    scale: isHovered ? 1 : 0.8
                  }}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 1)' }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={goToPrevious}
                  className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center luxury-shadow hover:shadow-lg transition-all pointer-events-auto"
                >
                  <ChevronLeft className="h-5 w-5 text-[#8B4513]" />
                </motion.button>

                <motion.button
                  initial={{ opacity: 0, x: 20, scale: 0.8 }}
                  animate={{ 
                    opacity: isHovered ? 1 : 0,
                    x: isHovered ? 0 : 20,
                    scale: isHovered ? 1 : 0.8
                  }}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 1)' }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={goToNext}
                  className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center luxury-shadow hover:shadow-lg transition-all pointer-events-auto"
                >
                  <ChevronRight className="h-5 w-5 text-[#8B4513]" />
                </motion.button>
              </div>
            )}

            {/* 3D Mode Controls */}
            {is3DMode && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2"
              >
                <motion.button
                  onClick={toggleRotation}
                  className={`px-3 py-2 rounded-full text-sm font-medium transition-all ${
                    isRotating 
                      ? 'bg-red-500 text-white shadow-lg' 
                      : 'bg-white/90 text-[#8B4513] hover:bg-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isRotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </motion.button>
                
                <motion.button
                  onClick={() => setRotationAngle(0)}
                  className="px-3 py-2 bg-white/90 text-[#8B4513] rounded-full hover:bg-white transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <RotateCcw className="w-4 h-4" />
                </motion.button>
              </motion.div>
            )}

            {/* Enhanced Image Indicators */}
            {allImages.length > 1 && !is3DMode && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                {allImages.map((_, index) => (
                  <motion.div
                    key={index}
                    animate={{
                      backgroundColor: index === currentImageIndex ? '#D2691E' : 'rgba(255, 255, 255, 0.6)',
                      scale: index === currentImageIndex ? 1.3 : 1,
                      boxShadow: index === currentImageIndex ? '0 0 10px rgba(210, 105, 30, 0.5)' : 'none'
                    }}
                    className="w-2 h-2 rounded-full cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex(index);
                    }}
                  />
                ))}
              </div>
            )}

            {/* Premium Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.isBestSeller && (
                <motion.div
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                >
                  <Badge className="bg-gradient-to-r from-[#D2691E] to-[#B8860B] text-white shadow-lg">
                    <Sparkles className="w-3 h-3 mr-1" />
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
                  <Badge className="bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg">
                    New
                  </Badge>
                </motion.div>
              )}
              
              {product.has360View && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
                >
                  <Badge className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg">
                    <Move3D className="w-3 h-3 mr-1" />
                    360°
                  </Badge>
                </motion.div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: isHovered ? 1 : 0.7, 
                  scale: isHovered ? 1 : 0.9 
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleWishlist}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg ${
                  isInWishlist 
                    ? 'bg-red-500 text-white' 
                    : 'bg-white/90 text-[#8B4513] hover:bg-white'
                }`}
              >
                <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
              </motion.button>

              {onVirtualTryOn && (
                <motion.button
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: isHovered ? 1 : 0.7, 
                    scale: isHovered ? 1 : 0.9 
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleVirtualTryOn}
                  className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
                >
                  <Camera className="w-5 h-5" />
                </motion.button>
              )}

              <motion.button
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: isHovered ? 1 : 0.7, 
                  scale: isHovered ? 1 : 0.9 
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggle3DMode}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg ${
                  is3DMode 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-white/90 text-[#8B4513] hover:bg-white'
                }`}
              >
                <Move3D className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Enhanced Product Details */}
          <motion.div 
            className="p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="font-semibold text-[#8B4513] text-lg leading-tight line-clamp-2 flex-1">
                {product.name}
              </h3>
              {product.rating && (
                <div className="flex items-center gap-1 ml-2">
                  <Star className="w-4 h-4 text-[#B8860B] fill-current" />
                  <span className="text-sm text-[#8B4513]/70 font-medium">
                    {product.rating}
                  </span>
                </div>
              )}
            </div>

            <p className="text-[#8B4513]/60 text-sm mb-4 line-clamp-2">
              {product.description}
            </p>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold text-[#8B4513]">
                  ₹{product.price.toLocaleString()}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-sm text-gray-500 line-through">
                      ₹{product.originalPrice.toLocaleString()}
                    </span>
                    <Badge className="bg-red-100 text-red-700 text-xs">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </Badge>
                  </>
                )}
              </div>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                className="flex-1 bg-gradient-to-r from-[#8B4513] to-[#A0522D] hover:from-[#A0522D] hover:to-[#D2691E] text-white premium-btn"
                size="sm"
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Add to Cart
              </Button>
              
              <Button
                onClick={() => onProductClick(product.id)}
                variant="outline"
                className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white"
                size="sm"
              >
                <Eye className="w-4 h-4 mr-2" />
                View
              </Button>
            </div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}