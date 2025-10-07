import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  ShoppingBag, 
  Eye, 
  Box, 
  RotateCcw, 
  Sparkles,
  Star,
  Truck,
  Shield,
  RotateCw
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CustomerReviews } from './CustomerReviews';
import { getProductById, ProductReview } from '../utils/productData';

interface ProductDetailProps {
  productId: string;
  onBack: () => void;
  onAddToCart: (id: string) => void;
  onTryOn: (id: string) => void;
  onBuyNow?: (id: string) => void;
}

export function ProductDetail({ productId, onBack, onAddToCart, onTryOn, onBuyNow }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Maroon');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [is360Active, setIs360Active] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const lastX = useRef(0);

  const product = getProductById(productId);

  // If product not found, return error state
  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-semibold text-[#4B1E1E] mb-4">Product Not Found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <Button onClick={onBack} className="bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E]">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </Card>
      </div>
    );
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!is360Active) return;
    isDragging.current = true;
    lastX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !is360Active) return;
    const deltaX = e.clientX - lastX.current;
    setRotation(prev => prev + deltaX * 0.5);
    lastX.current = e.clientX;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setZoomPosition({ x, y });
  };

  const handleBuyNow = () => {
    if (onBuyNow) {
      onBuyNow(product.id);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <div className="container mx-auto px-4 py-8">
        {/* Back button */}
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 hover:bg-[#d4af37]/10"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <Card className="overflow-hidden">
              <CardContent className="p-0 relative">
                <div 
                  className={`relative overflow-hidden ${is360Active ? 'cursor-grab active:cursor-grabbing' : isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
                  onMouseDown={is360Active ? handleMouseDown : undefined}
                  onMouseMove={is360Active ? handleMouseMove : handleImageMouseMove}
                  onMouseUp={is360Active ? handleMouseUp : undefined}
                  onMouseLeave={is360Active ? handleMouseUp : undefined}
                  onClick={() => !is360Active && setIsZoomed(!isZoomed)}
                >
                  <motion.div
                    style={{ rotateY: is360Active ? rotation : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  >
                    <ImageWithFallback
                      src={product.images?.[currentImageIndex] ?? product.image}
                      alt={product.name}
                      className={`w-full h-96 lg:h-[600px] object-cover transition-transform duration-300 ${
                        isZoomed && !is360Active ? 'scale-150' : ''
                      }`}
                      style={
                        isZoomed && !is360Active
                          ? {
                              transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                            }
                          : undefined
                      }
                    />
                  </motion.div>

                  {/* 360° overlay */}
                  {is360Active && (
                    <div className="absolute inset-0 bg-[#4B1E1E]/10 flex items-center justify-center pointer-events-none">
                      <div className="bg-white/90 px-4 py-2 rounded-full flex items-center gap-2">
                        <RotateCw className="h-4 w-4 text-[#d4af37]" />
                        <span className="text-sm font-medium">Drag to rotate</span>
                      </div>
                    </div>
                  )}

                  {/* Zoom overlay */}
                  {isZoomed && !is360Active && (
                    <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full flex items-center gap-2">
                      <Eye className="h-4 w-4 text-[#d4af37]" />
                      <span className="text-sm font-medium">Click to zoom out</span>
                    </div>
                  )}
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-[#d4af37] text-[#4B1E1E]">
                    {product.originalPrice ? `${Math.round((1 - product.price / product.originalPrice) * 100)}% OFF` : ''}
                  </Badge>
                </div>

                {/* Action buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <Button
                    size="icon"
                    variant={is360Active ? "default" : "secondary"}
                    className={is360Active ? "bg-[#d4af37] text-[#4B1E1E]" : "bg-white/90"}
                    onClick={() => setIs360Active(!is360Active)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  
                  <Button
                    size="icon"
                    variant="secondary"
                    className="bg-white/90"
                  >
                    <Box className="h-4 w-4" />
                  </Button>

                  <Button
                    size="icon"
                    variant="secondary"
                    className="bg-white/90"
                    onClick={() => setIsWishlisted(!isWishlisted)}
                  >
                    <Heart 
                      className={`h-4 w-4 ${
                        isWishlisted ? 'text-red-500 fill-red-500' : 'text-gray-600'
                      }`} 
                    />
                  </Button>

                  <Button
                    size="icon"
                    variant="secondary"
                    className="bg-white/90"
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Image Thumbnails */}
            <div className="grid grid-cols-4 gap-2">
              {(product.images ?? []).map((image, index) => (
                <Card 
                  key={index}
                  className={`overflow-hidden cursor-pointer transition-all duration-200 ${
                    currentImageIndex === index 
                      ? 'ring-2 ring-[#d4af37] shadow-lg' 
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => setCurrentImageIndex(index)}
                >
                  <CardContent className="p-0">
                    <ImageWithFallback
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="border-[#d4af37] text-[#d4af37]">
                  {product.category}
                </Badge>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  <span className="text-sm">{product.rating}</span>
                  <span className="text-sm text-gray-500">({product.reviewCount} reviews)</span>
                </div>
              </div>

              <h1 className="text-3xl font-serif text-[#4B1E1E] mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-[#4B1E1E]">
                  ₹{product.price.toLocaleString()}
                </span>
                <span className="text-xl text-gray-500 line-through">
                  {product.originalPrice ? `₹${product.originalPrice.toLocaleString()}` : ''}
                </span>
                <Badge className="bg-green-100 text-green-800">
                  {product.originalPrice ? `Save ₹${(product.originalPrice - product.price).toLocaleString()}` : ''}
                </Badge>
              </div>

              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <Separator />

            {/* Size Selection */}
            <div>
              <h3 className="font-medium text-[#4B1E1E] mb-3">Size</h3>
              <div className="flex flex-wrap gap-2">
                {(product.sizes ?? []).map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? "default" : "outline"}
                    size="sm"
                    className={
                      selectedSize === size 
                        ? "bg-[#d4af37] text-[#4B1E1E] hover:bg-[#d4af37]/90" 
                        : "border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37]/10"
                    }
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-medium text-[#4B1E1E] mb-3">Color</h3>
              <div className="flex flex-wrap gap-2">
                {(product.colors ?? []).map((color) => (
                  <Button
                    key={color}
                    variant={selectedColor === color ? "default" : "outline"}
                    size="sm"
                    className={
                      selectedColor === color 
                        ? "bg-[#d4af37] text-[#4B1E1E] hover:bg-[#d4af37]/90" 
                        : "border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37]/10"
                    }
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </Button>
                ))}
              </div>
            </div>

            <Separator />

            {/* Action Buttons */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <Button
                  size="lg"
                  className="flex-1 bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E] font-medium"
                  onClick={() => onAddToCart(product.id)}
                >
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="flex-1 border-[#4B1E1E] text-[#4B1E1E] hover:bg-[#4B1E1E] hover:text-white"
                  onClick={() => onTryOn(product.id)}
                >
                  <Sparkles className="h-5 w-5 mr-2" />
                  AI Try-On
                </Button>
              </div>

              <Button
                variant="outline"
                size="lg"
                className="w-full border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37]/10"
                onClick={handleBuyNow}
              >
                Buy Now
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <Truck className="h-6 w-6 text-[#d4af37] mx-auto mb-2" />
                <p className="text-xs text-gray-600">Free Shipping</p>
              </div>
              <div className="text-center">
                <RotateCcw className="h-6 w-6 text-[#d4af37] mx-auto mb-2" />
                <p className="text-xs text-gray-600">Easy Returns</p>
              </div>
              <div className="text-center">
                <Shield className="h-6 w-6 text-[#d4af37] mx-auto mb-2" />
                <p className="text-xs text-gray-600">Authentic</p>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16"
        >
            <CustomerReviews
            reviews={product.reviews ?? []}
            rating={product.rating}
            reviewCount={product.reviewCount}
            productId={product.id}
            onAddReview={(review) => {
              // Handle new review submission
              console.log('New review:', review);
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}