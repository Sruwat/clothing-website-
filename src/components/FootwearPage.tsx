import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Filter, SortAsc, Grid, List, Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { getProductsByCategory } from '../utils/productData';

interface FootwearPageProps {
  onBack: () => void;
  onProductClick: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onWishlistToggle: (productId: string) => void;
  user?: any;
}

export function FootwearPage({ onBack, onProductClick, onAddToCart, onWishlistToggle, user }: FootwearPageProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popularity');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');

  // Get all footwear products
  const allFootwearProducts = [
    ...getProductsByCategory('Women Footwear'),
    ...getProductsByCategory('Men Footwear')
  ];

  const subcategories = [
    { id: 'all', name: 'All Footwear', count: allFootwearProducts.length },
    { id: 'women', name: 'Women Footwear', count: getProductsByCategory('Women Footwear').length },
    { id: 'men', name: 'Men Footwear', count: getProductsByCategory('Men Footwear').length },
    { id: 'kids', name: 'Kids Footwear', count: 0 },
    { id: 'sports', name: 'Sports Shoes', count: 0 },
    { id: 'formal', name: 'Formal Shoes', count: 1 }
  ];

  const filteredProducts = selectedSubcategory === 'all' 
    ? allFootwearProducts 
    : selectedSubcategory === 'women'
    ? getProductsByCategory('Women Footwear')
    : selectedSubcategory === 'men'
    ? getProductsByCategory('Men Footwear')
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white sticky top-0 z-50 shadow-lg"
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
            <div>
              <h1 className="text-2xl font-bold">Footwear Collection</h1>
              <p className="text-white/80">Step out in style with premium footwear</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-[#8B4513] mb-4">
            Step Into Elegance
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our premium collection of footwear crafted for comfort, style, and durability. 
            From elegant heels to comfortable flats, formal shoes to casual sneakers - find your perfect pair.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-3">
            {subcategories.map((subcategory) => (
              <Button
                key={subcategory.id}
                variant={selectedSubcategory === subcategory.id ? "default" : "outline"}
                onClick={() => setSelectedSubcategory(subcategory.id)}
                className={selectedSubcategory === subcategory.id 
                  ? "bg-[#8B4513] hover:bg-[#8B4513]/90 text-white" 
                  : "border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white"
                }
                disabled={subcategory.count === 0}
              >
                {subcategory.name} ({subcategory.count})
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
            <Button variant="outline" className="border-[#8B4513] text-[#8B4513]">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline" className="border-[#8B4513] text-[#8B4513]">
              <SortAsc className="h-4 w-4 mr-2" />
              Sort by: {sortBy}
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'grid' ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode('grid')}
              className={viewMode === 'grid' ? "bg-[#8B4513]" : "border-[#8B4513] text-[#8B4513]"}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode('list')}
              className={viewMode === 'list' ? "bg-[#8B4513]" : "border-[#8B4513] text-[#8B4513]"}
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
              <Card className={`overflow-hidden bg-white/80 backdrop-blur-sm border border-[#8B4513]/10 hover:shadow-xl transition-all duration-300 ${
                viewMode === 'list' ? 'flex flex-row' : ''
              }`}>
                <div className={`relative ${viewMode === 'list' ? 'w-48 flex-shrink-0' : 'aspect-square'} overflow-hidden`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.isBestSeller && (
                    <Badge className="absolute top-3 left-3 bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white shadow-lg">
                      Bestseller
                    </Badge>
                  )}
                  {product.isNew && (
                    <Badge className="absolute top-3 right-3 bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg">
                      New
                    </Badge>
                  )}
                  {product.has360View && (
                    <Badge className="absolute bottom-3 left-3 bg-blue-600 text-white text-xs">
                      360° View
                    </Badge>
                  )}
                  {product.has3DView && (
                    <Badge className="absolute bottom-3 right-3 bg-purple-600 text-white text-xs">
                      3D View
                    </Badge>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => onProductClick(product.id)}
                        className="bg-white/90 text-[#8B4513] hover:bg-white shadow-lg"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => onWishlistToggle(product.id)}
                        className="bg-white/90 text-[#8B4513] hover:bg-white shadow-lg"
                      >
                        <Heart className={`h-4 w-4 ${user?.wishlist?.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className={`p-6 ${viewMode === 'list' ? 'flex-1 flex flex-col justify-between' : ''}`}>
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary" className="text-xs bg-[#8B4513]/10 text-[#8B4513] border border-[#8B4513]/20">
                        {product.category}
                      </Badge>
                      {product.subcategory && (
                        <Badge variant="outline" className="text-xs border-[#8B4513]/30 text-[#8B4513]">
                          {product.subcategory}
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold text-[#8B4513] mb-3 line-clamp-2 group-hover:text-[#A0522D] transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xl font-bold text-[#8B4513]">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <>
                          <span className="text-sm text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                          <Badge className="bg-green-100 text-green-700 text-xs">
                            {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                          </Badge>
                        </>
                      )}
                    </div>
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
                      <span className="text-sm text-gray-500">({product.reviewCount} reviews)</span>
                    </div>
                    {product.sizes && product.sizes.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs text-gray-600 mb-2">Available Sizes:</p>
                        <div className="flex gap-2 flex-wrap">
                          {product.sizes.slice(0, 5).map((size, index) => (
                            <div key={index} className="text-xs bg-gray-100 px-2 py-1 rounded border border-gray-200">
                              {size}
                            </div>
                          ))}
                          {product.sizes.length > 5 && (
                            <div className="text-xs bg-gray-100 px-2 py-1 rounded border border-gray-200">
                              +{product.sizes.length - 5} more
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                    {product.colors && product.colors.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs text-gray-600 mb-2">Available Colors:</p>
                        <div className="flex gap-2">
                          {product.colors.slice(0, 3).map((color, index) => (
                            <div key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {color}
                            </div>
                          ))}
                          {product.colors.length > 3 && (
                            <div className="text-xs bg-gray-100 px-2 py-1 rounded">
                              +{product.colors.length - 3} more
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  <Button
                    onClick={() => onAddToCart(product.id)}
                    className="w-full bg-gradient-to-r from-[#8B4513] to-[#A0522D] hover:from-[#A0522D] hover:to-[#8B4513] text-white shadow-lg transform hover:scale-105 transition-all duration-300"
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
              <div className="w-24 h-24 bg-[#8B4513]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="h-12 w-12 text-[#8B4513]/50" />
              </div>
              <h3 className="text-xl font-semibold text-[#8B4513] mb-2">No Footwear Found</h3>
              <p className="text-gray-500 mb-6">
                We're expanding our footwear collection. Check back soon for more amazing shoes!
              </p>
              <Button
                onClick={() => setSelectedSubcategory('all')}
                className="bg-[#8B4513] hover:bg-[#8B4513]/90 text-white"
              >
                View All Footwear
              </Button>
            </div>
          </motion.div>
        )}

        {/* Size Guide */}
        {selectedSubcategory === 'all' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <Card className="p-8 bg-gradient-to-br from-[#8B4513]/5 to-[#A0522D]/5 border border-[#8B4513]/10">
              <h3 className="text-2xl font-bold text-[#8B4513] text-center mb-6">
                Find Your Perfect Fit
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="font-semibold text-[#8B4513] mb-3">Size Guide</h4>
                  <p className="text-gray-600 mb-4">
                    Use our comprehensive size chart to find the perfect fit for your feet.
                  </p>
                  <Button variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                    View Size Chart
                  </Button>
                </div>
                <div>
                  <h4 className="font-semibold text-[#8B4513] mb-3">Free Returns</h4>
                  <p className="text-gray-600 mb-4">
                    Not the right fit? Return within 30 days for a full refund or exchange.
                  </p>
                  <Button variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                    Return Policy
                  </Button>
                </div>
                <div>
                  <h4 className="font-semibold text-[#8B4513] mb-3">Expert Help</h4>
                  <p className="text-gray-600 mb-4">
                    Need sizing advice? Our footwear experts are here to help you choose.
                  </p>
                  <Button variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                    Contact Support
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}