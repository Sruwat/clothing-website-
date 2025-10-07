import React from 'react';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowRight, Sparkles, Eye, Box } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ProductCard } from './ProductCard';
import { User, getRecommendedProducts, sampleProducts } from '../utils/productData';

interface HomePageProps {
  onProductClick: (productId: string) => void;
  onCategoryClick: (category: string) => void;
  user?: User | null;
  onAddToCart: (productId: string) => void;
  onWishlistToggle: (productId: string) => void;
}

export function HomePage({ onProductClick, onCategoryClick, user, onAddToCart, onWishlistToggle }: HomePageProps) {
  const recommendedProducts = user ? getRecommendedProducts(user.id) : sampleProducts.slice(0, 4);
  const categories = [
    {
      name: 'Sarees',
      image: 'https://images.unsplash.com/photo-1697657898337-3a9a143f4135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzaWxrJTIwc2FyZWUlMjBlbGVnYW50JTIwZ29sZHxlbnwxfHx8fDE3NTg1NDIzMjl8MA&ixlib=rb-4.1.0&q=80&w=400',
      count: '2,450+ styles'
    },
    {
      name: 'Lehengas',
      image: 'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBsZWhlbmdhJTIwd2VkZGluZyUyMGRyZXNzfGVufDF8fHx8MTc1ODU0MjMzMnww&ixlib=rb-4.1.0&q=80&w=400',
      count: '1,200+ designs'
    },
    {
      name: 'Kurtis',
      image: 'https://images.unsplash.com/photo-1599584082894-52c6d8fc48c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBrdXJ0aSUyMGV0aG5pYyUyMHdlYXJ8ZW58MXx8fHwxNzU4NTQyMzM1fDA&ixlib=rb-4.1.0&q=80&w=400',
      count: '3,800+ pieces'
    },
    {
      name: 'Men\'s Ethnic',
      image: 'https://images.unsplash.com/photo-1744551358303-46edae8b374b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBldGhuaWMlMjB3ZWFyJTIwa3VydGF8ZW58MXx8fHwxNzU4NTQyMzQwfDA&ixlib=rb-4.1.0&q=80&w=400',
      count: '950+ items'
    },
    {
      name: 'Jewelry',
      image: 'https://images.unsplash.com/photo-1642595990436-04950a0611aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBqZXdlbHJ5JTIwdHJhZGl0aW9uYWwlMjBnb2xkfGVufDF8fHx8MTc1ODUxNTEwNnww&ixlib=rb-4.1.0&q=80&w=400',
      count: '5,600+ pieces'
    },
    {
      name: 'Accessories',
      image: 'https://images.unsplash.com/photo-1642595990436-04950a0611aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBqZXdlbHJ5JTIwdHJhZGl0aW9uYWwlMjBnb2xkfGVufDF8fHx8MTc1ODUxNTEwNnww&ixlib=rb-4.1.0&q=80&w=400',
      count: '2,100+ items'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF9F6] to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#4B1E1E]/20 to-[#d4af37]/20" />
        
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d4af37' fill-opacity='0.1' fill-rule='evenodd'%3E%3Cpath d='m0 40l40-40h-40v40zm40 0v-40h-40l40 40z'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(212, 175, 55, 0.3)',
                    '0 0 40px rgba(212, 175, 55, 0.5)',
                    '0 0 20px rgba(212, 175, 55, 0.3)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
              >
                <Sparkles className="h-4 w-4 text-[#d4af37]" />
                <span className="text-sm text-[#4B1E1E]">Festive Collection 2024</span>
              </motion.div>

              <h1 className="text-4xl lg:text-6xl font-serif text-[#4B1E1E] mb-6 leading-tight">
                Elegance
                <br />
                <span className="text-[#d4af37]">Redefined</span>
              </h1>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Discover our exquisite collection of traditional Indian wear with modern sophistication. 
                Experience 360° views and AI-powered styling recommendations.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E] font-medium group"
                  onClick={() => onCategoryClick('all')}
                >
                  Explore Collection
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button
                  size="lg"
                  variant="outline"
                  className="border-[#4B1E1E] text-[#4B1E1E] hover:bg-[#4B1E1E] hover:text-white"
                  onClick={() => onProductClick('featured-saree')}
                >
                  View Featured Item
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <Card className="overflow-hidden shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
                <CardContent className="p-0 relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNzU4NTQyMzQzfDA&ixlib=rb-4.1.0&q=80&w=600"
                    alt="Featured Royal Silk Saree"
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge className="bg-[#d4af37] text-[#4B1E1E] hover:bg-[#d4af37]/90">
                      <Eye className="h-3 w-3 mr-1" />
                      360° View
                    </Badge>
                    <Badge className="bg-[#4B1E1E] text-white">
                      <Box className="h-3 w-3 mr-1" />
                      3D Available
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-4">
                    <h3 className="font-serif text-lg text-[#4B1E1E] mb-1">Royal Silk Saree</h3>
                    <p className="text-[#d4af37] font-medium">₹12,999</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-serif text-[#4B1E1E] mb-4">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our curated collections of authentic Indian fashion, from traditional sarees to contemporary ethnic wear.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  y: -8,
                  transition: { type: "spring", stiffness: 300 }
                }}
                onClick={() => onCategoryClick(category.name.toLowerCase())}
                className="cursor-pointer group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <ImageWithFallback
                        src={category.image}
                        alt={category.name}
                        className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#4B1E1E]/60 to-transparent" />
                    </div>
                    <div className="p-4 text-center">
                      <h3 className="font-medium text-[#4B1E1E] mb-1">{category.name}</h3>
                      <p className="text-xs text-[#d4af37]">{category.count}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-serif text-[#4B1E1E] mb-4">Why Choose TrendyNaari?</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'Premium Quality Fabrics',
                description: 'Handpicked premium fabrics and materials sourced directly from skilled artisans across India'
              },
              {
                icon: Eye,
                title: 'Authentic Craftsmanship',
                description: 'Every piece showcases traditional Indian artistry with contemporary design elements'
              },
              {
                icon: Box,
                title: 'Curated Collections',
                description: 'Thoughtfully curated ethnic wear collections for every occasion and celebration'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#d4af37]/10 rounded-full mb-4">
                  <feature.icon className="h-8 w-8 text-[#d4af37]" />
                </div>
                <h3 className="text-xl font-serif text-[#4B1E1E] mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommendations Section */}
      {user && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="h-6 w-6 text-[#d4af37]" />
                <h2 className="text-3xl font-serif text-[#4B1E1E]">For You</h2>
              </div>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Personalized recommendations based on your style preferences and browsing history
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard
                    product={product}
                    onProductClick={onProductClick}
                    onAddToCart={onAddToCart}
                    onWishlistToggle={onWishlistToggle}
                    isWishlisted={user?.wishlist?.includes(product.id)}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Trending Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-serif text-[#4B1E1E] mb-4">Trending Now</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover what's popular among our customers this season
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sampleProducts.filter(p => p.isBestSeller || p.isNew).slice(0, 4).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard
                  product={product}
                  onProductClick={onProductClick}
                  onAddToCart={onAddToCart}
                  onWishlistToggle={onWishlistToggle}
                  isWishlisted={user?.wishlist?.includes(product.id)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}