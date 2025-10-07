import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Filter, SortAsc, Grid, List, Heart, ShoppingCart, Eye, Star, Clock, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { sampleProducts } from '../utils/productData';

interface SalePageProps {
  onBack: () => void;
  onProductClick: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onWishlistToggle: (productId: string) => void;
  user?: any;
}

export function SalePage({ onBack, onProductClick, onAddToCart, onWishlistToggle, user }: SalePageProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('discount');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Get products with discounts (original price > current price)
  const saleProducts = sampleProducts.filter(product => 
    product.originalPrice && product.originalPrice > product.price
  );

  const categories = [
    { id: 'all', name: 'All Sale Items', count: saleProducts.length },
    { id: 'Women Ethnic', name: 'Women Ethnic', count: saleProducts.filter(p => p.category === 'Women Ethnic').length },
    { id: 'Women Western', name: 'Women Western', count: saleProducts.filter(p => p.category === 'Women Western').length },
    { id: 'Men Ethnic', name: 'Men Ethnic', count: saleProducts.filter(p => p.category === 'Men Ethnic').length },
    { id: 'Men Formal', name: 'Men Formal', count: saleProducts.filter(p => p.category === 'Men Formal').length },
    { id: 'Accessories', name: 'Accessories', count: saleProducts.filter(p => p.category === 'Jewelry' || p.category === 'Bags').length }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? saleProducts 
    : selectedCategory === 'Accessories'
    ? saleProducts.filter(p => p.category === 'Jewelry' || p.category === 'Bags')
    : saleProducts.filter(p => p.category === selectedCategory);

  // Calculate discount percentage
  const getDiscountPercentage = (originalPrice: number, currentPrice: number) => {
    return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-red-600 to-red-700 text-white sticky top-0 z-50 shadow-lg"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center gap-3">
              <Zap className="h-8 w-8 text-yellow-300" />
              <div>
                <h1 className="text-2xl font-bold">🔥 MEGA SALE 🔥</h1>
                <p className="text-white/80">Up to 70% off on premium fashion</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-8">
        {/* Sale Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <Card className="p-8 bg-gradient-to-r from-red-50 via-pink-50 to-orange-50 border-2 border-red-200 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-orange-500/5" />
            <div className="relative z-10 text-center">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-4"
              >
                <Badge className="text-lg px-6 py-2 bg-red-600 text-white shadow-lg">
                  LIMITED TIME OFFER
                </Badge>
              </motion.div>
              <h2 className="text-4xl font-bold text-red-700 mb-4">
                SAVE BIG ON LUXURY FASHION
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Don't miss out on incredible deals across all categories. Premium quality at unbeatable prices!
              </p>
              <div className="flex items-center justify-center gap-6 text-red-700">
                <div className="text-center">
                  <Clock className="h-8 w-8 mx-auto mb-2" />
                  <p className="font-semibold">Limited Time</p>
                </div>
                <div className="text-center">
                  <Zap className="h-8 w-8 mx-auto mb-2" />
                  <p className="font-semibold">Flash Deals</p>
                </div>
                <div className="text-center">
                  <Star className="h-8 w-8 mx-auto mb-2 fill-red-700" />
                  <p className="font-semibold">Premium Quality</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={selectedCategory === category.id 
                  ? "bg-red-600 hover:bg-red-700 text-white" 
                  : "border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
                }
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Filters and Sort */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8"
        >
          <div className="flex items-center gap-4">
            <Button variant="outline" className="border-red-600 text-red-600">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline" className="border-red-600 text-red-600">
              <SortAsc className="h-4 w-4 mr-2" />
              Sort by: {sortBy}
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'grid' ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode('grid')}
              className={viewMode === 'grid' ? "bg-red-600" : "border-red-600 text-red-600"}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode('list')}
              className={viewMode === 'list' ? "bg-red-600" : "border-red-600 text-red-600"}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "grid grid-cols-1 gap-4"
          }
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <Card className={`overflow-hidden bg-white/90 backdrop-blur-sm border-2 border-red-100 hover:border-red-300 hover:shadow-xl transition-all duration-300 ${
                viewMode === 'list' ? 'flex flex-row' : ''
              }`}>
                <div className={`relative ${viewMode === 'list' ? 'w-48 flex-shrink-0' : 'aspect-square'} overflow-hidden`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Discount Badge */}
                  {product.originalPrice && (
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: -45 }}
                      transition={{ delay: 0.6 + index * 0.1, type: "spring" }}
                      className="absolute top-3 left-3"
                    >
                      <Badge className="bg-red-600 text-white font-bold px-3 py-1 shadow-lg transform rotate-45 origin-center">
                        {getDiscountPercentage(product.originalPrice, product.price)}% OFF
                      </Badge>
                    </motion.div>
                  )}

                  {product.isBestSeller && (
                    <Badge className="absolute top-3 right-3 bg-yellow-500 text-black shadow-lg">
                      Bestseller
                    </Badge>
                  )}

                  {product.has360View && (
                    <Badge className="absolute bottom-3 left-3 bg-blue-600 text-white text-xs">
                      360° View
                    </Badge>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => onProductClick(product.id)}
                        className="bg-white/90 text-red-600 hover:bg-white shadow-lg"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => onWishlistToggle(product.id)}
                        className="bg-white/90 text-red-600 hover:bg-white shadow-lg"
                      >
                        <Heart className={`h-4 w-4 ${user?.wishlist?.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className={`p-6 ${viewMode === 'list' ? 'flex-1 flex flex-col justify-between' : ''}`}>
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary" className="text-xs bg-red-50 text-red-700 border border-red-200">
                        {product.category}
                      </Badge>
                      {product.subcategory && (
                        <Badge variant="outline" className="text-xs border-red-300 text-red-600">
                          {product.subcategory}
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-3 line-clamp-2 group-hover:text-red-700 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xl font-bold text-red-600">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-lg text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                    {product.originalPrice && (
                      <div className="mb-4">
                        <p className="text-sm text-green-700 font-medium">
                          You save ₹{(product.originalPrice - product.price).toLocaleString()}
                        </p>
                      </div>
                    )}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 font-medium">{product.rating}</span>
                      <span className="text-sm text-gray-500">({product.reviewCount})</span>
                    </div>
                  </div>
                  <Button
                    onClick={() => onAddToCart(product.id)}
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg transform hover:scale-105 transition-all duration-300"
                    size="sm"
                  >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="h-12 w-12 text-red-500" />
              </div>
              <h3 className="text-xl font-semibold text-red-700 mb-2">No Sale Items Found</h3>
              <p className="text-gray-500 mb-6">
                Check back soon for amazing deals and discounts!
              </p>
              <Button
                onClick={() => setSelectedCategory('all')}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                View All Sale Items
              </Button>
            </div>
          </motion.div>
        )}

        {/* Sale Stats */}
        {selectedCategory === 'all' && filteredProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <Card className="p-8 bg-gradient-to-br from-red-50 to-orange-50 border border-red-200">
              <h3 className="text-2xl font-bold text-red-700 text-center mb-8">
                Sale Highlights
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    {Math.max(...filteredProducts.map(p => p.originalPrice ? getDiscountPercentage(p.originalPrice, p.price) : 0))}%
                  </div>
                  <p className="text-gray-600">Maximum Discount</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    ₹{Math.max(...filteredProducts.map(p => p.originalPrice ? p.originalPrice - p.price : 0)).toLocaleString()}
                  </div>
                  <p className="text-gray-600">Maximum Savings</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-red-600 mb-2">
                    {filteredProducts.length}
                  </div>
                  <p className="text-gray-600">Items on Sale</p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}