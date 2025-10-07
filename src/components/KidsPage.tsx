import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Heart, 
  ShoppingBag, 
  Star, 
  Filter,
  SlidersHorizontal,
  Grid3X3,
  List,
  Sparkles,
  Heart as HeartIcon,
  Eye,
  Baby,
  Gift
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { getProductsByCategory, Product } from '../utils/productData';

interface KidsPageProps {
  onBack: () => void;
  onProductClick: (id: string) => void;
  onAddToCart: (id: string) => void;
  onWishlistToggle: (id: string) => void;
  user?: any;
}

export function KidsPage({ onBack, onProductClick, onAddToCart, onWishlistToggle, user }: KidsPageProps) {
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedGender, setSelectedGender] = useState('all');

  // Get kids products
  const products = getProductsByCategory('kids');

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest First' },
    { value: 'rating', label: 'Customer Rating' }
  ];

  const categories = [
    'All Kids',
    'Dresses',
    'Shirts & Tops',
    'Pants & Shorts',
    'Ethnic Wear',
    'Party Wear',
    'Casual Wear',
    'School Uniforms',
    'Sleepwear',
    'Accessories'
  ];

  const ageGroups = [
    '0-6 Months',
    '6-12 Months',
    '1-2 Years',
    '2-4 Years',
    '4-6 Years',
    '6-8 Years',
    '8-10 Years',
    '10-12 Years',
    '12+ Years'
  ];

  const priceRanges = [
    'Under ₹500',
    '₹500 - ₹1,000',
    '₹1,000 - ₹2,000',
    '₹2,000 - ₹3,000',
    'Above ₹3,000'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3]">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.2) 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, rgba(255,255,255,0.2) 0%, transparent 50%)`
          }} />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 py-16">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-8 text-white hover:bg-white/10 border border-white/20"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Baby className="w-8 h-8 text-yellow-300" />
              <h1 className="text-4xl md:text-5xl font-bold">Kids Collection</h1>
              <HeartIcon className="w-8 h-8 text-pink-300" />
            </div>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Adorable fashion for your little ones - comfortable, stylish, and made with love
            </p>
            <div className="flex items-center justify-center gap-2 text-yellow-300">
              <Sparkles className="w-5 h-5" />
              <span className="font-medium">Safe Materials • Comfortable Fit • Playful Designs</span>
              <Sparkles className="w-5 h-5" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Gender Selection Tabs */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-1 py-4">
            {[
              { id: 'all', label: 'All Kids', icon: Gift },
              { id: 'boys', label: 'Boys', icon: Baby },
              { id: 'girls', label: 'Girls', icon: HeartIcon }
            ].map(({ id, label, icon: Icon }) => (
              <Button
                key={id}
                variant={selectedGender === id ? 'default' : 'ghost'}
                onClick={() => setSelectedGender(id)}
                className={`flex items-center gap-2 ${
                  selectedGender === id 
                    ? 'bg-purple-500 text-white' 
                    : 'text-purple-600 hover:bg-purple-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}
          >
            <Card className="p-6 bg-white/80 backdrop-blur-sm border border-purple-200 sticky top-4">
              <h3 className="font-semibold text-purple-600 mb-6 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters
              </h3>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Categories</h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-purple-300" />
                      <span className="text-sm text-gray-700 hover:text-purple-600">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Age Groups */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Age Group</h4>
                <div className="space-y-2">
                  {ageGroups.map((age) => (
                    <label key={age} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-purple-300" />
                      <span className="text-sm text-gray-700 hover:text-purple-600">{age}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label key={range} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="price" className="border-purple-300" />
                      <span className="text-sm text-gray-700 hover:text-purple-600">{range}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {['0-3M', '3-6M', '6-12M', '1-2Y', '2-3Y', '3-4Y', '4-5Y', '5-6Y', '6-7Y', '7-8Y'].map((size) => (
                    <Button
                      key={size}
                      variant="outline"
                      size="sm"
                      className="border-purple-300 text-purple-600 hover:bg-purple-50"
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <Button 
                variant="outline" 
                className="w-full border-purple-500 text-purple-600 hover:bg-purple-50"
              >
                Clear All Filters
              </Button>
            </Card>
          </motion.div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-8"
            >
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden border-purple-500 text-purple-600"
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>
                <p className="text-gray-600">
                  Showing <span className="font-medium">{products.length}</span> products
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-purple-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-200"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                {/* View Mode */}
                <div className="flex gap-1 border border-purple-300 rounded-lg p-1">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className={viewMode === 'grid' ? 'bg-purple-500 text-white' : 'text-purple-600'}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className={viewMode === 'list' ? 'bg-purple-500 text-white' : 'text-purple-600'}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Products Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                  : 'grid-cols-1'
              }`}
            >
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  <Card className="overflow-hidden bg-white/90 backdrop-blur-sm border border-purple-200 luxury-card hover:shadow-xl transition-shadow">
                    <CardContent className="p-0">
                      <div className="relative overflow-hidden">
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className={`w-full transition-transform duration-500 group-hover:scale-110 ${
                            viewMode === 'grid' ? 'h-64' : 'h-48'
                          } object-cover`}
                        />
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {/* Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-2">
                          {product.discount && (
                            <Badge className="bg-red-500 text-white">
                              {product.discount}% OFF
                            </Badge>
                          )}
                          {product.isNew && (
                            <Badge className="bg-green-500 text-white">
                              New
                            </Badge>
                          )}
                          <Badge className="bg-gradient-to-r from-pink-400 to-purple-400 text-white">
                            Kids
                          </Badge>
                        </div>

                        {/* Action Buttons */}
                        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Button
                            size="icon"
                            variant="secondary"
                            className="bg-white/90 hover:bg-white"
                            onClick={(e) => {
                              e.stopPropagation();
                              onWishlistToggle(product.id);
                            }}
                          >
                            <Heart className={`h-4 w-4 ${
                              user?.wishlist?.includes(product.id) 
                                ? 'text-red-500 fill-red-500' 
                                : 'text-gray-600'
                            }`} />
                          </Button>
                          <Button
                            size="icon"
                            variant="secondary"
                            className="bg-white/90 hover:bg-white"
                          >
                            <Eye className="h-4 w-4 text-gray-600" />
                          </Button>
                        </div>

                        {/* Quick Add to Cart */}
                        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Button
                            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
                            onClick={(e) => {
                              e.stopPropagation();
                              onAddToCart(product.id);
                            }}
                          >
                            <ShoppingBag className="h-4 w-4 mr-2" />
                            Add to Cart
                          </Button>
                        </div>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline" className="border-purple-400 text-purple-600">
                            {product.category}
                          </Badge>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                            <span className="text-sm text-gray-600">{product.rating}</span>
                          </div>
                        </div>

                        <h3 
                          className="font-medium text-gray-900 mb-2 line-clamp-2 cursor-pointer hover:text-purple-600"
                          onClick={() => onProductClick(product.id)}
                        >
                          {product.name}
                        </h3>

                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-lg font-bold text-purple-600">
                            ₹{product.price.toLocaleString()}
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">
                              ₹{product.originalPrice.toLocaleString()}
                            </span>
                          )}
                        </div>

                        {/* Age Range */}
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded">Age 2-4Y</span>
                          <span className="bg-gray-100 px-2 py-1 rounded">Soft Cotton</span>
                          <span className="bg-gray-100 px-2 py-1 rounded">Easy Care</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Load More */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-center mt-12"
            >
              <Button
                variant="outline"
                size="lg"
                className="border-purple-500 text-purple-600 hover:bg-purple-50"
              >
                Load More Products
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}