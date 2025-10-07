import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { User, getProductById } from '../utils/productData';
import { toast } from 'sonner';

interface WishlistPageProps {
  user: User | null;
  onBack: () => void;
  onProductClick: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onWishlistToggle: (productId: string) => void;
}

export function WishlistPage({ 
  user, 
  onBack, 
  onProductClick, 
  onAddToCart, 
  onWishlistToggle 
}: WishlistPageProps) {
  // Early return if no user
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md mx-auto px-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-[#8B4513]/10 rounded-full"
          >
            <Heart className="h-12 w-12 text-[#8B4513]" />
          </motion.div>
          
          <div>
            <h2 className="text-2xl font-medium text-[#8B4513] mb-2">Please Sign In</h2>
            <p className="text-gray-600 mb-6">You need to be signed in to view your wishlist.</p>
            
            <Button
              onClick={onBack}
              className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] hover:from-[#A0522D] hover:to-[#D2691E] text-white"
            >
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const wishlistProducts = (user.wishlist?.map(id => getProductById(id)).filter(Boolean) || []) as any[];

  const handleAddToCart = (productId: string) => {
    onAddToCart(productId);
    toast.success('Added to cart!', {
      description: 'Item has been added to your cart',
    });
  };

  const handleRemoveFromWishlist = (productId: string) => {
    const product = getProductById(productId);
    onWishlistToggle(productId);
    toast.success('Removed from wishlist!', {
      description: `${product?.name} removed from your wishlist`,
    });
  };

  if (wishlistProducts.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md mx-auto px-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-[#8B4513]/10 rounded-full"
          >
            <Heart className="h-12 w-12 text-[#8B4513]" />
          </motion.div>
          
          <div>
            <h2 className="text-2xl font-medium text-[#8B4513] mb-2">Your wishlist is empty</h2>
            <p className="text-gray-600 mb-6">Save items you love to view them later and easily add them to your cart.</p>
            
            <Button
              onClick={onBack}
              className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] hover:from-[#A0522D] hover:to-[#D2691E] text-white"
            >
              Start Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3]">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="hover:bg-[#8B4513]/10 text-[#8B4513]"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="font-medium text-[#8B4513]">My Wishlist</h1>
            <p className="text-gray-600">{wishlistProducts.length} item(s) saved for later</p>
          </div>
        </div>

        {/* Wishlist Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {wishlistProducts.map((product, index) => (
            product && (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Card className="overflow-hidden hover:shadow-lg transition-all duration-300">
                <CardContent className="p-0">
                  <div 
                    className="relative cursor-pointer"
                    onClick={() => onProductClick(product.id)}
                  >
                    <div className="aspect-square overflow-hidden">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                      {product.isNew && (
                        <Badge className="bg-green-500 text-white">NEW</Badge>
                      )}
                      {product.isBestSeller && (
                        <Badge className="bg-[#8B4513] text-white">BESTSELLER</Badge>
                      )}
                      {product.originalPrice && product.originalPrice > product.price && (
                        <Badge className="bg-red-500 text-white">
                          {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                        </Badge>
                      )}
                    </div>

                    {/* Remove from wishlist button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveFromWishlist(product.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </motion.button>
                  </div>

                  <div className="p-4 space-y-3">
                    <div>
                      <h3 
                        className="font-medium text-[#8B4513] line-clamp-2 cursor-pointer hover:text-[#A0522D] transition-colors"
                        onClick={() => onProductClick(product.id)}
                      >
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-600">{product.category}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#8B4513]">
                        ₹{product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-gray-500 line-through">
                          ₹{product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Button
                        className="flex-1 bg-gradient-to-r from-[#8B4513] to-[#A0522D] hover:from-[#A0522D] hover:to-[#D2691E] text-white"
                        onClick={() => handleAddToCart(product.id)}
                      >
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                      
                      <Button
                        variant="outline"
                        className="border-red-500 text-red-500 hover:bg-red-50"
                        onClick={() => handleRemoveFromWishlist(product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
            )
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <Card className="max-w-md mx-auto">
            <CardContent className="p-6">
              <h3 className="font-medium text-[#8B4513] mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513]/10"
                  onClick={() => {
                    wishlistProducts.forEach(product => {
                      if (product) handleAddToCart(product.id);
                    });
                  }}
                >
                  Add All to Cart
                </Button>
                <Button
                  className="w-full bg-gradient-to-r from-[#8B4513] to-[#A0522D] hover:from-[#A0522D] hover:to-[#D2691E] text-white"
                  onClick={onBack}
                >
                  Continue Shopping
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}