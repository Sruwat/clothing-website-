import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Heart, Eye, Box, ShoppingBag } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

import { Product } from '../utils/productData';

interface ProductCardProps {
  product: Product;
  onProductClick: (id: string) => void;
  onAddToCart: (id: string) => void;
  onWishlistToggle: (id: string) => void;
  isWishlisted?: boolean;
}

export function ProductCard({ product, onProductClick, onAddToCart, onWishlistToggle, isWishlisted }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ 
        y: -8,
        rotateY: 5,
        transition: { type: "spring", stiffness: 300 }
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="cursor-pointer perspective-1000"
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white group">
        <CardContent className="p-0">
          {/* Image Section */}
          <div className="relative overflow-hidden">
            <motion.div
              animate={{
                scale: isHovered ? 1.1 : 1,
              }}
              transition={{ duration: 0.5 }}
            >
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover"
                onClick={() => onProductClick(product.id)}
              />
            </motion.div>

            {/* Shimmer overlay on hover */}
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{
                x: isHovered ? '100%' : '-100%',
                opacity: isHovered ? 1 : 0,
              }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.isBestSeller && (
                <Badge className="bg-[#d4af37] text-[#4B1E1E] hover:bg-[#d4af37]/90">
                  Best Seller
                </Badge>
              )}
              {product.has360View && (
                <Badge variant="secondary" className="bg-white/90 text-[#4B1E1E]">
                  <Eye className="h-3 w-3 mr-1" />
                  360°
                </Badge>
              )}
              {product.has3DView && (
                <Badge variant="secondary" className="bg-white/90 text-[#4B1E1E]">
                  <Box className="h-3 w-3 mr-1" />
                  3D
                </Badge>
              )}
            </div>

            {/* Wishlist button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                onWishlistToggle(product.id);
              }}
              className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
            >
              <Heart 
                className={`h-4 w-4 transition-colors ${
                  isWishlisted 
                    ? 'text-red-500 fill-red-500' 
                    : 'text-gray-600 hover:text-red-500'
                }`} 
              />
            </motion.button>

            {/* Hover overlay with actions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-[#4B1E1E]/20 backdrop-blur-sm flex items-center justify-center"
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ 
                  y: isHovered ? 0 : 20, 
                  opacity: isHovered ? 1 : 0 
                }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <Button
                  size="sm"
                  className="bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E] font-medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(product.id);
                  }}
                >
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Product Info */}
          <div className="p-4" onClick={() => onProductClick(product.id)}>
            <div className="mb-2">
              <p className="text-xs text-[#d4af37] uppercase tracking-wide mb-1">
                {product.category}
              </p>
              <h3 className="font-medium text-[#4B1E1E] line-clamp-2 group-hover:text-[#d4af37] transition-colors">
                {product.name}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-[#4B1E1E]">
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
              {product.originalPrice && (
                <span className="text-xs text-green-600 font-medium">
                  {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                </span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}