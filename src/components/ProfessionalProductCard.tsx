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
  Camera,
  ShoppingCart,
  Share2,
  Bookmark,
  TrendingUp,
  Award,
  Shield,
  Zap,
  ArrowRight
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Product } from '../utils/productData';

interface ProfessionalProductCardProps {
  product: Product;
  onProductClick: (id: string) => void;
  onAddToCart: (id: string) => void;
  onWishlistToggle: (id: string) => void;
  onVirtualTryOn?: (id: string) => void;
  isInWishlist?: boolean;
  layout?: 'grid' | 'wide' | 'featured';
}

export function ProfessionalProductCard({ 
  product, 
  onProductClick, 
  onAddToCart, 
  onWishlistToggle, 
  onVirtualTryOn,
  isInWishlist = false,
  layout = 'grid'
}: ProfessionalProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [is3DMode, setIs3DMode] = useState(false);
  const [isRotating, setIsRotating] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [autoSlideInterval, setAutoSlideInterval] = useState<NodeJS.Timeout | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Get all images for the product
  const allImages = product.images && product.images.length > 0 ? product.images : [product.image];

  // Auto-slide images on hover
  useEffect(() => {
    if (isHovered && allImages.length > 1 && !is3DMode) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
      }, 2000);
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
        setRotationAngle(prev => (prev + 2) % 360);
      }, 16);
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

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsQuickViewOpen(true);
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

  // Calculate discount percentage
  const originalPrice = product.originalPrice || product.price * 1.3;
  const discountPercentage = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  // Determine card dimensions based on layout
  const getCardClasses = () => {
    switch (layout) {
      case 'wide':
        return 'w-full max-w-6xl mx-auto';
      case 'featured':
        return 'w-full max-w-4xl mx-auto';
      default:
        return 'w-full max-w-sm mx-auto';
    }
  };

  const getImageHeight = () => {
    switch (layout) {
      case 'wide':
        return 'h-80 md:h-96';
      case 'featured':
        return 'h-96 md:h-[450px]';
      default:
        return 'h-80';
    }
  };

  const getLayoutContent = () => {
    if (layout === 'wide') {
      return (
        <div className="flex flex-col lg:flex-row">
          {/* Image Section */}
          <div className={`relative overflow-hidden ${getImageHeight()} lg:w-1/2`}>
            {renderImageSection()}
          </div>
          
          {/* Content Section */}
          <div className="p-6 lg:w-1/2 flex flex-col justify-between">
            {renderContentSection(true)}
          </div>
        </div>
      );
    }

    return (
      <>
        <div className={`relative overflow-hidden ${getImageHeight()}`}>
          {renderImageSection()}
        </div>
        <div className="p-6">
          {renderContentSection(false)}
        </div>
      </>
    );
  };

  const renderImageSection = () => (
    <>
      {/* Main Image with 3D Transform */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentImageIndex}-${is3DMode}`}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ 
            opacity: 1, 
            scale: isHovered ? 1.08 : 1,
            rotateY: is3DMode ? rotationAngle : 0,
            rotateX: is3DMode ? (isHovered ? 8 : 0) : 0
          }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ 
            duration: is3DMode ? 0.1 : 0.8,
            ease: "easeInOut"
          }}
          className="absolute inset-0 cursor-pointer"
          style={{ 
            transformStyle: 'preserve-3d',
            transformOrigin: 'center center'
          }}
          onClick={() => onProductClick(product.id)}
        >
          <ImageWithFallback
            src={allImages[currentImageIndex]}
            alt={`${product.name} - View ${currentImageIndex + 1}`}
            className="w-full h-full object-cover"
          />

          {/* 3D Overlay Effects */}
          {is3DMode && (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10 pointer-events-none" />
              <motion.div
                className="absolute inset-0 border border-blue-400/30 rounded-lg"
                animate={{ 
                  boxShadow: [
                    '0 0 20px rgba(59, 130, 246, 0.2)',
                    '0 0 40px rgba(147, 51, 234, 0.2)',
                    '0 0 20px rgba(59, 130, 246, 0.2)'
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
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
          duration: 1.8,
          ease: "easeInOut",
          delay: isHovered ? 0.3 : 0
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 pointer-events-none z-10"
        style={{ width: '25%' }}
      />

      {/* Image Navigation */}
      {allImages.length > 1 && !is3DMode && (
        <div className="absolute inset-0 flex items-center justify-between px-3 pointer-events-none">
          <motion.button
            initial={{ opacity: 0, x: -15, scale: 0.9 }}
            animate={{ 
              opacity: isHovered ? 1 : 0,
              x: isHovered ? 0 : -15,
              scale: isHovered ? 1 : 0.9
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            onClick={goToPrevious}
            className="w-12 h-12 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center luxury-shadow hover:shadow-xl transition-all pointer-events-auto z-20"
          >
            <ChevronLeft className="h-5 w-5 text-[#8B4513]" />
          </motion.button>

          <motion.button
            initial={{ opacity: 0, x: 15, scale: 0.9 }}
            animate={{ 
              opacity: isHovered ? 1 : 0,
              x: isHovered ? 0 : 15,
              scale: isHovered ? 1 : 0.9
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            onClick={goToNext}
            className="w-12 h-12 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center luxury-shadow hover:shadow-xl transition-all pointer-events-auto z-20"
          >
            <ChevronRight className="h-5 w-5 text-[#8B4513]" />
          </motion.button>
        </div>
      )}

      {/* Image Indicators */}
      {allImages.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {allImages.map((_, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImageIndex(index);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'bg-white shadow-lg scale-125' 
                  : 'bg-white/60 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}

      {/* Top Action Buttons */}
      <div className="absolute top-4 right-4 flex flex-col gap-3 z-20">
        {/* Wishlist Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: -10 }}
          animate={{ 
            opacity: isHovered ? 1 : 0.7,
            scale: isHovered ? 1 : 0.9,
            y: isHovered ? 0 : -5
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleWishlist}
          className={`w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 luxury-shadow ${
            isInWishlist 
              ? 'bg-red-500 text-white' 
              : 'bg-white/90 text-[#8B4513] hover:bg-red-50'
          }`}
        >
          <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
        </motion.button>

        {/* Quick View Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: -10 }}
          animate={{ 
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.9,
            y: isHovered ? 0 : -5
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ delay: 0.05 }}
          onClick={handleQuickView}
          className="w-11 h-11 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-[#8B4513] hover:bg-blue-50 transition-all duration-300 luxury-shadow"
        >
          <Eye className="w-5 h-5" />
        </motion.button>

        {/* 3D Mode Toggle */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: -10 }}
          animate={{ 
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.9,
            y: isHovered ? 0 : -5
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ delay: 0.1 }}
          onClick={toggle3DMode}
          className={`w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 luxury-shadow ${
            is3DMode 
              ? 'bg-blue-500 text-white' 
              : 'bg-white/90 text-[#8B4513] hover:bg-blue-50'
          }`}
        >
          <Move3D className="w-5 h-5" />
        </motion.button>

        {/* Virtual Try-On Button */}
        {onVirtualTryOn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: -10 }}
            animate={{ 
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1 : 0.9,
              y: isHovered ? 0 : -5
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ delay: 0.15 }}
            onClick={handleVirtualTryOn}
            className="w-11 h-11 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 luxury-shadow hover:from-purple-600 hover:to-pink-600"
          >
            <Scan className="w-5 h-5" />
          </motion.button>
        )}
      </div>

      {/* Top Left Badges */}
      <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
        {product.isNew && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: -10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 shadow-lg">
              <Sparkles className="w-3 h-3 mr-1" />
              New
            </Badge>
          </motion.div>
        )}
        
        {discountPercentage > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: -10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Badge className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 shadow-lg">
              -{discountPercentage}% OFF
            </Badge>
          </motion.div>
        )}
        
        {product.isTrending && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: -10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 shadow-lg">
              <TrendingUp className="w-3 h-3 mr-1" />
              Trending
            </Badge>
          </motion.div>
        )}
      </div>

      {/* 3D Controls */}
      {is3DMode && (
        <div className="absolute bottom-4 right-4 flex gap-2 z-20">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleRotation}
            className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 luxury-shadow ${
              isRotating 
                ? 'bg-blue-500 text-white' 
                : 'bg-white/90 text-[#8B4513]'
            }`}
          >
            {isRotating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              setRotationAngle(0);
            }}
            className="w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-[#8B4513] hover:bg-gray-50 transition-all duration-300 luxury-shadow"
          >
            <RotateCcw className="w-4 h-4" />
          </motion.button>
        </div>
      )}
    </>
  );

  const renderContentSection = (isWideLayout: boolean) => (
    <div className={`space-y-4 ${isWideLayout ? 'h-full flex flex-col justify-between' : ''}`}>
      {/* Product Info */}
      <div className="space-y-3">
        {/* Brand and Rating */}
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-[#8B4513] border-[#8B4513]/30 bg-[#8B4513]/5">
            {product.brand || 'Premium'}
          </Badge>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-gray-700">
              {product.rating || '4.8'} ({product.reviewCount || product.reviews?.length || '127'})
            </span>
          </div>
        </div>

        {/* Product Name */}
        <h3 className="font-semibold text-lg text-gray-900 line-clamp-2 group-hover:text-[#8B4513] transition-colors">
          {product.name}
        </h3>

        {/* Product Description */}
        {isWideLayout && (
          <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
            {product.description || 'Premium quality product crafted with attention to detail. Perfect for those who appreciate luxury and style.'}
          </p>
        )}

        {/* Price Section */}
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-[#8B4513]">
            ₹{product.price.toLocaleString()}
          </span>
          {discountPercentage > 0 && (
            <span className="text-lg text-gray-500 line-through">
              ₹{originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Features */}
        {isWideLayout && (
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1 text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded-full">
              <Shield className="w-3 h-3" />
              Quality Assured
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded-full">
              <Zap className="w-3 h-3" />
              Fast Delivery
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded-full">
              <Award className="w-3 h-3" />
              Premium
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className={`${isWideLayout ? 'mt-auto' : ''}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: isHovered ? 1 : 0.8,
            y: isHovered ? 0 : 10
          }}
          className="flex gap-3"
        >
          <Button
            onClick={handleAddToCart}
            className="flex-1 bg-gradient-to-r from-[#8B4513] to-[#A0522D] hover:from-[#A0522D] hover:to-[#D2691E] text-white rounded-xl h-12 font-medium premium-btn transition-all duration-300"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
          
          <Button
            onClick={() => onProductClick(product.id)}
            variant="outline"
            className="px-6 border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white rounded-xl h-12 transition-all duration-300"
          >
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Secondary Actions */}
        {isWideLayout && (
          <div className="flex justify-center gap-4 mt-4 pt-4 border-t border-gray-100">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-600 hover:text-[#8B4513] hover:bg-[#8B4513]/5"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button
              variant="ghost"
              size="sm" 
              className="text-gray-600 hover:text-[#8B4513] hover:bg-[#8B4513]/5"
            >
              <Bookmark className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <motion.div
      whileHover={{ y: -12, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ 
        type: "spring", 
        stiffness: 400, 
        damping: 30,
        layout: { duration: 0.3 }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => {
        setIsHovered(false);
        setCurrentImageIndex(0);
      }}
      className={`cursor-pointer group ${getCardClasses()}`}
      style={{ perspective: '1200px' }}
    >
      <Card className="overflow-hidden border-0 luxury-shadow hover:shadow-2xl transition-all duration-700 bg-white/98 backdrop-blur-sm relative">
        <CardContent className="p-0">
          {getLayoutContent()}
        </CardContent>
      </Card>
    </motion.div>
  );
}