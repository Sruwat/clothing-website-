import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { ProfessionalProductCard } from './ProfessionalProductCard';
import { sampleProducts, User } from '../utils/productData';
import { 
  ArrowLeft, 
  Filter, 
  SlidersHorizontal, 
  Grid3X3, 
  List,
  ChevronDown,
  X
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  has360View: boolean;
  has3DView: boolean;
  isWishlisted?: boolean;
  isBestSeller?: boolean;
  occasion?: string;
  fabric?: string;
}

interface ProductListingProps {
  category?: string;
  onBack: () => void;
  onProductClick: (id: string) => void;
  onAddToCart: (id: string) => void;
  onWishlistToggle: (id: string) => void;
  user?: User | null;
}

export function ProductListing({ 
  category, 
  onBack, 
  onProductClick, 
  onAddToCart, 
  onWishlistToggle,
  user 
}: ProductListingProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('featured');

  // Import products from data file
  const allProducts = sampleProducts;

  const categories = ['Sarees', 'Lehengas', 'Kurtis', 'Men\'s Ethnic', 'Jewelry', 'Accessories'];
  const occasions = ['Wedding', 'Festive', 'Casual', 'Party', 'Office'];
  const fabrics = ['Silk', 'Cotton', 'Georgette', 'Chiffon', 'Velvet', 'Linen'];

  const filteredProducts = allProducts.filter(product => {
    if (category && category !== 'all' && product.category.toLowerCase() !== category.toLowerCase()) {
      return false;
    }
    if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
      return false;
    }
    if (selectedOccasions.length > 0 && product.occasion && !selectedOccasions.includes(product.occasion)) {
      return false;
    }
    if (selectedFabrics.length > 0 && product.fabric && !selectedFabrics.includes(product.fabric)) {
      return false;
    }
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }
    return true;
  });

  const handleCategoryFilter = (categoryName: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories(prev => [...prev, categoryName]);
    } else {
      setSelectedCategories(prev => prev.filter(c => c !== categoryName));
    }
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedOccasions([]);
    setSelectedFabrics([]);
    setPriceRange([0, 50000]);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={onBack}
              className="hover:bg-[#d4af37]/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-serif text-[#4B1E1E]">
                {category ? category.charAt(0).toUpperCase() + category.slice(1) : 'All Products'}
              </h1>
              <p className="text-gray-600">{filteredProducts.length} items found</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Sort dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-[#d4af37] rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#d4af37]/20"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>

            {/* View mode toggle */}
            <div className="flex border border-[#d4af37] rounded-lg">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className={viewMode === 'grid' ? 'bg-[#d4af37] text-[#4B1E1E]' : ''}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
                className={viewMode === 'list' ? 'bg-[#d4af37] text-[#4B1E1E]' : ''}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Filter toggle */}
            <Button
              variant="outline"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37]/10"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ 
              x: isFilterOpen ? 0 : -300, 
              opacity: isFilterOpen ? 1 : 0 
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`${isFilterOpen ? 'block' : 'hidden'} w-80 space-y-6`}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-[#4B1E1E]">Filters</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearAllFilters}
                    className="text-[#d4af37] hover:bg-[#d4af37]/10"
                  >
                    Clear All
                  </Button>
                </div>

                {/* Price Range */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-[#4B1E1E] mb-3">Price Range</h4>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={50000}
                      step={1000}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>₹{priceRange[0].toLocaleString()}</span>
                      <span>₹{priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>

                  <Separator />

                  {/* Categories */}
                  <div>
                    <h4 className="font-medium text-[#4B1E1E] mb-3">Category</h4>
                    <div className="space-y-3">
                      {categories.map((cat) => (
                        <div key={cat} className="flex items-center space-x-2">
                          <Checkbox
                            id={cat}
                            checked={selectedCategories.includes(cat)}
                            onCheckedChange={(checked) => 
                              handleCategoryFilter(cat, checked as boolean)
                            }
                          />
                          <label
                            htmlFor={cat}
                            className="text-sm text-gray-700 cursor-pointer"
                          >
                            {cat}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Occasions */}
                  <div>
                    <h4 className="font-medium text-[#4B1E1E] mb-3">Occasion</h4>
                    <div className="space-y-3">
                      {occasions.map((occasion) => (
                        <div key={occasion} className="flex items-center space-x-2">
                          <Checkbox
                            id={occasion}
                            checked={selectedOccasions.includes(occasion)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedOccasions(prev => [...prev, occasion]);
                              } else {
                                setSelectedOccasions(prev => prev.filter(o => o !== occasion));
                              }
                            }}
                          />
                          <label
                            htmlFor={occasion}
                            className="text-sm text-gray-700 cursor-pointer"
                          >
                            {occasion}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Fabrics */}
                  <div>
                    <h4 className="font-medium text-[#4B1E1E] mb-3">Fabric</h4>
                    <div className="space-y-3">
                      {fabrics.map((fabric) => (
                        <div key={fabric} className="flex items-center space-x-2">
                          <Checkbox
                            id={fabric}
                            checked={selectedFabrics.includes(fabric)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedFabrics(prev => [...prev, fabric]);
                              } else {
                                setSelectedFabrics(prev => prev.filter(f => f !== fabric));
                              }
                            }}
                          />
                          <label
                            htmlFor={fabric}
                            className="text-sm text-gray-700 cursor-pointer"
                          >
                            {fabric}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Active filters */}
            {(selectedCategories.length > 0 || selectedOccasions.length > 0 || selectedFabrics.length > 0) && (
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {selectedCategories.map((cat) => (
                    <Badge
                      key={cat}
                      variant="secondary"
                      className="bg-[#d4af37]/10 text-[#4B1E1E] hover:bg-[#d4af37]/20"
                    >
                      {cat}
                      <X
                        className="h-3 w-3 ml-1 cursor-pointer"
                        onClick={() => handleCategoryFilter(cat, false)}
                      />
                    </Badge>
                  ))}
                  {selectedOccasions.map((occasion) => (
                    <Badge
                      key={occasion}
                      variant="secondary"
                      className="bg-[#d4af37]/10 text-[#4B1E1E] hover:bg-[#d4af37]/20"
                    >
                      {occasion}
                      <X
                        className="h-3 w-3 ml-1 cursor-pointer"
                        onClick={() => 
                          setSelectedOccasions(prev => prev.filter(o => o !== occasion))
                        }
                      />
                    </Badge>
                  ))}
                  {selectedFabrics.map((fabric) => (
                    <Badge
                      key={fabric}
                      variant="secondary"
                      className="bg-[#d4af37]/10 text-[#4B1E1E] hover:bg-[#d4af37]/20"
                    >
                      {fabric}
                      <X
                        className="h-3 w-3 ml-1 cursor-pointer"
                        onClick={() => 
                          setSelectedFabrics(prev => prev.filter(f => f !== fabric))
                        }
                      />
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Products */}
            <div className={`grid gap-8 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProfessionalProductCard
                    product={product}
                    onProductClick={onProductClick}
                    onAddToCart={onAddToCart}
                    onWishlistToggle={onWishlistToggle}
                    isInWishlist={user?.wishlist?.includes(product.id)}
                    layout={viewMode === 'grid' ? 'wide' : 'featured'}
                  />
                </motion.div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">No products found matching your filters.</p>
                <Button
                  variant="outline"
                  onClick={clearAllFilters}
                  className="border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37]/10"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}