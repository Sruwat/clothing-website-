import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Search, MessageCircle, ChevronRight, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

import { CartItem, User, Product, getProductById, sampleProducts } from '../utils/productData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AIFeaturesPageProps {
  onBack: () => void;
  cartItems: CartItem[];
  user?: User | null;
  onProductClick: (productId: string) => void;
}

export function AIFeaturesPage({ onBack, cartItems, user, onProductClick }: AIFeaturesPageProps) {
  const [activeFeature, setActiveFeature] = useState<string>('smart-search');
  const [searchQuery, setSearchQuery] = useState('');

  const aiFeatures = [
    {
      id: 'smart-search',
      title: 'Smart Search',
      description: 'AI-powered product discovery',
      icon: Search,
      color: 'bg-green-500',
      available: true
    },
    {
      id: 'chat-assistant',
      title: 'AI Chat Assistant',
      description: 'Get instant styling advice',
      icon: MessageCircle,
      color: 'bg-indigo-500',
      available: true
    },
    {
      id: 'virtual-tryon',
      title: 'Virtual Try-On Closet',
      description: 'Try before you buy with AI',
      icon: TrendingUp,
      color: 'bg-purple-500',
      available: true
    }
  ];



  const renderSmartSearchFeature = () => (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="h-5 w-5 text-green-500" />
          Smart Search & Recommendations
        </CardTitle>
        <CardDescription>
          AI-powered search with personalized suggestions
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative">
          <Input
            placeholder="Try: 'red saree for wedding' or 'casual kurta for office'"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10"
          />
          <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
        </div>

        <div className="space-y-4">
          <h3 className="font-medium">For You</h3>
          <div className="grid grid-cols-2 gap-4">
            {sampleProducts.slice(0, 4).map((product) => (
              <div
                key={product.id}
                className="cursor-pointer group"
                onClick={() => onProductClick(product.id)}
              >
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-2">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <h4 className="font-medium text-sm truncate">{product.name}</h4>
                <p className="text-sm text-gray-600">₹{product.price.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-green-500" />
                  <span className="text-xs text-green-600">Trending</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-medium">Smart Suggestions</h3>
          {['Festive collection for Diwali', 'Workwear ethnic outfits', 'Wedding guest attire'].map((suggestion) => (
            <div
              key={suggestion}
              className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
            >
              <span className="text-sm">{suggestion}</span>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] pb-8">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="hover:bg-[#d4af37]/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-[#4B1E1E]">AI Features</h1>
            <p className="text-gray-600">Experience the future of fashion with AI</p>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {aiFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card 
                  className={`cursor-pointer transition-all ${
                    activeFeature === feature.id 
                      ? 'ring-2 ring-[#d4af37] shadow-lg' 
                      : 'hover:shadow-md'
                  } ${!feature.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={() => feature.available && setActiveFeature(feature.id)}
                >
                  <CardContent className="p-4 text-center space-y-2">
                    <div className={`w-12 h-12 ${feature.color} rounded-full flex items-center justify-center mx-auto`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-medium text-sm">{feature.title}</h3>
                    <p className="text-xs text-gray-500">{feature.description}</p>
                    {!feature.available && (
                      <Badge variant="secondary" className="text-xs">Coming Soon</Badge>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Feature Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFeature}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeFeature === 'smart-search' && renderSmartSearchFeature()}
            {activeFeature === 'chat-assistant' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-indigo-500" />
                    AI Chat Assistant
                  </CardTitle>
                  <CardDescription>
                    Get instant styling advice and product recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-indigo-50 p-4 rounded-lg">
                      <p className="text-sm text-indigo-900">
                        👋 Hi! I'm your AI styling assistant. Ask me anything about fashion, styling tips, or help finding the perfect outfit!
                      </p>
                    </div>
                    <Textarea 
                      placeholder="Ask me anything about styling, sizes, or product recommendations..."
                      className="min-h-20"
                    />
                    <Button className="w-full bg-indigo-500 hover:bg-indigo-600">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
            {activeFeature === 'virtual-tryon' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-purple-500" />
                    Try-Before-You-Buy Virtual Closet
                  </CardTitle>
                  <CardDescription>
                    Experience clothes virtually with AI-powered try-on technology
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h3 className="font-medium text-purple-900 mb-2">🎯 Reduce Return Rates by 70%</h3>
                    <p className="text-sm text-purple-800">
                      Our AI gives you confidence in fit and style before you buy, dramatically reducing the need for returns.
                    </p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-[#4B1E1E] mb-3">Upload Your Photo</h4>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-400 transition-colors cursor-pointer">
                        <div className="mx-auto mb-4 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                          <TrendingUp className="h-6 w-6 text-purple-600" />
                        </div>
                        <p className="text-sm text-gray-600 mb-2">Upload a clear front-facing photo</p>
                        <Button size="sm" variant="outline" className="border-purple-500 text-purple-600">
                          Choose Photo
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-[#4B1E1E] mb-3">AI Avatar Option</h4>
                      <div className="border border-gray-200 rounded-lg p-6 text-center">
                        <div className="mx-auto mb-4 w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                          <Search className="h-6 w-6 text-indigo-600" />
                        </div>
                        <p className="text-sm text-gray-600 mb-2">Use AI-generated avatar based on your measurements</p>
                        <Button size="sm" className="bg-indigo-500 hover:bg-indigo-600">
                          Create Avatar
                        </Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-lg">
                    <h4 className="font-medium text-[#4B1E1E] mb-3">✨ Features</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                          Real-time outfit visualization
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                          Size and fit prediction
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                          Color matching analysis
                        </li>
                      </ul>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                          Style compatibility score
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                          Save virtual outfits
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                          Share with friends
                        </li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <Button className="bg-purple-600 hover:bg-purple-700 px-8">
                      Start Virtual Try-On Experience
                    </Button>
                    <p className="text-xs text-gray-500 mt-2">
                      Your photos are processed securely and never stored permanently
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </AnimatePresence>
      </div>


    </div>
  );
}