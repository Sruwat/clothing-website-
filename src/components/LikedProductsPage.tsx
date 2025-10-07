import React from 'react';
import { motion } from 'motion/react';
import { Heart, ArrowLeft, ShoppingBag, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { PageTransition, FadeInSection, StaggerContainer, StaggerItem } from './PageTransition';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { sampleProducts, User } from '../utils/productData';

interface LikedProductsPageProps {
  user: User | null;
  onBack: () => void;
  onProductClick: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onWishlistToggle: (productId: string) => void;
}

export function LikedProductsPage({ 
  user, 
  onBack, 
  onProductClick, 
  onAddToCart, 
  onWishlistToggle 
}: LikedProductsPageProps) {
  const likedProducts = sampleProducts.filter(product => 
    user?.wishlist?.includes(product.id)
  );

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <FadeInSection>
            <div className="flex items-center gap-4 mb-8">
              <Button onClick={onBack} variant="outline" className="border-[#8B4513] text-[#8B4513]">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
                  <Heart className="w-8 h-8 text-red-500 fill-current" />
                  Liked Products
                </h1>
                <p className="text-[#8B4513]/70">
                  {likedProducts.length} {likedProducts.length === 1 ? 'item' : 'items'} in your wishlist
                </p>
              </div>
            </div>
          </FadeInSection>

          {/* Products Grid */}
          {likedProducts.length > 0 ? (
            <FadeInSection delay={0.2}>
              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {likedProducts.map((product) => (
                  <StaggerItem key={product.id}>
                    <Card className="luxury-card overflow-hidden">
                      <CardContent className="p-0">
                        <div className="relative">
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="w-full h-48 object-cover"
                          />
                          
                          {/* Remove from wishlist button */}
                          <motion.button
                            onClick={() => onWishlistToggle(product.id)}
                            className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Heart className="w-4 h-4 fill-current" />
                          </motion.button>

                          {/* Badges */}
                          <div className="absolute top-2 left-2 flex flex-col gap-1">
                            {product.isNew && (
                              <Badge className="bg-green-500 text-white text-xs">New</Badge>
                            )}
                            {product.isBestSeller && (
                              <Badge className="bg-yellow-500 text-white text-xs">Best Seller</Badge>
                            )}
                          </div>
                        </div>
                        
                        <div className="p-4">
                          <h3 className="font-semibold text-[#8B4513] mb-2 line-clamp-2">
                            {product.name}
                          </h3>
                          <p className="text-[#8B4513]/60 text-sm mb-3 line-clamp-2">
                            {product.description}
                          </p>
                          
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-lg font-bold text-[#8B4513]">
                              ₹{product.price.toLocaleString()}
                            </span>
                            {product.originalPrice && product.originalPrice > product.price && (
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-500 line-through">
                                  ₹{product.originalPrice.toLocaleString()}
                                </span>
                                <Badge className="bg-red-100 text-red-700 text-xs">
                                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                                </Badge>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex gap-2">
                            <Button
                              onClick={() => onAddToCart(product.id)}
                              className="flex-1 bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white premium-btn"
                              size="sm"
                            >
                              <ShoppingBag className="w-4 h-4 mr-2" />
                              Add to Cart
                            </Button>
                            
                            <Button
                              onClick={() => onProductClick(product.id)}
                              variant="outline"
                              className="border-[#8B4513] text-[#8B4513]"
                              size="sm"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </FadeInSection>
          ) : (
            <FadeInSection delay={0.2}>
              <div className="text-center py-16">
                <Heart className="w-24 h-24 text-[#8B4513]/20 mx-auto mb-6" />
                <h2 className="text-2xl font-bold text-[#8B4513] mb-4">No Liked Products Yet</h2>
                <p className="text-[#8B4513]/70 mb-8 max-w-md mx-auto">
                  Start exploring our collection and save your favorite items to your wishlist!
                </p>
                <Button
                  onClick={onBack}
                  className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white premium-btn"
                >
                  Continue Shopping
                </Button>
              </div>
            </FadeInSection>
          )}
        </div>
      </div>
    </PageTransition>
  );
}