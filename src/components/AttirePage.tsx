import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Filter, SortAsc, Grid, List, Heart, ShoppingCart, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { getProductsByCategory } from '../utils/productData';

interface AttirePageProps {
  onBack: () => void;
  onProductClick: (productId: string) => void;
  onAddToCart: (productId: string) => void;
  onWishlistToggle: (productId: string) => void;
  user?: any;
}

export function AttirePage({ onBack, onProductClick, onAddToCart, onWishlistToggle, user }: AttirePageProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popularity');
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');

  // Get all attire products
  const allAttireProducts = [
    ...getProductsByCategory('Women Ethnic'),
    ...getProductsByCategory('Women Western'),
    ...getProductsByCategory('Men Ethnic'),
    ...getProductsByCategory('Men Formal'),
    ...getProductsByCategory('Kids Boys'),
    ...getProductsByCategory('Kids Girls')
  ];

  const subcategories = [
    { id: 'all', name: 'All Attire', count: allAttireProducts.length },
    { id: 'women-ethnic', name: 'Women Ethnic', count: getProductsByCategory('Women Ethnic').length },
    { id: 'women-western', name: 'Women Western', count: getProductsByCategory('Women Western').length },
    { id: 'men-ethnic', name: 'Men Ethnic', count: getProductsByCategory('Men Ethnic').length },
    { id: 'men-formal', name: 'Men Formal', count: getProductsByCategory('Men Formal').length },
    { id: 'kids', name: 'Kids Wear', count: getProductsByCategory('Kids Boys').length + getProductsByCategory('Kids Girls').length }
  ];

  const filteredProducts = selectedSubcategory === 'all' 
    ? allAttireProducts 
    : selectedSubcategory === 'kids'
    ? [...getProductsByCategory('Kids Boys'), ...getProductsByCategory('Kids Girls')]
    : getProductsByCategory(selectedSubcategory === 'women-ethnic' ? 'Women Ethnic' : 
                           selectedSubcategory === 'women-western' ? 'Women Western' :
                           selectedSubcategory === 'men-ethnic' ? 'Men Ethnic' : 'Men Formal');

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
              <h1 className="text-2xl font-bold">Attire Collection</h1>
              <p className="text-white/80">Discover ethnic & western wear for all</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-8">
        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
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
          transition={{ delay: 0.2 }}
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
          transition={{ delay: 0.3 }}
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
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className={`overflow-hidden bg-white/80 backdrop-blur-sm border border-[#8B4513]/10 hover:shadow-lg transition-all duration-300 ${
                viewMode === 'list' ? 'flex flex-row' : ''
              }`}>
                <div className={`relative ${viewMode === 'list' ? 'w-48 flex-shrink-0' : 'aspect-square'} overflow-hidden`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  {product.isBestSeller && (
                    <Badge className="absolute top-2 left-2 bg-[#8B4513] text-white">
                      Bestseller
                    </Badge>
                  )}
                  {product.isNew && (
                    <Badge className="absolute top-2 right-2 bg-green-600 text-white">
                      New
                    </Badge>
                  )}
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => onProductClick(product.id)}
                        className="bg-white/90 text-[#8B4513] hover:bg-white"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => onWishlistToggle(product.id)}
                        className="bg-white/90 text-[#8B4513] hover:bg-white"
                      >
                        <Heart className={`h-4 w-4 ${user?.wishlist?.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </div>
                <div className={`p-4 ${viewMode === 'list' ? 'flex-1 flex flex-col justify-between' : ''}`}>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs bg-[#8B4513]/10 text-[#8B4513]">
                        {product.category}
                      </Badge>
                      {product.subcategory && (
                        <Badge variant="outline" className="text-xs border-[#8B4513]/30 text-[#8B4513]">
                          {product.subcategory}
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold text-[#8B4513] mb-2 line-clamp-2">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg font-bold text-[#8B4513]">₹{product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}>
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">({product.reviewCount})</span>
                    </div>
                  </div>
                  <Button
                    onClick={() => onAddToCart(product.id)}
                    className="w-full bg-[#8B4513] hover:bg-[#8B4513]/90 text-white"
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
            className="text-center py-16"
          >
            <p className="text-gray-500 text-lg">No products found in this category</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}