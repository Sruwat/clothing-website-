import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ArrowLeft, Search, Clock, Eye, Heart, Share2, Calendar, 
  User, Tag, Bookmark, TrendingUp, ChevronRight, Filter,
  MessageCircle, Facebook, Twitter, Instagram, Mail
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  BlogPost, 
  BlogCategory, 
  getBlogPosts, 
  getBlogPostsByCategory, 
  searchBlogPosts,
  blogCategories 
} from '../utils/blogData';

interface BlogPageProps {
  onBack: () => void;
  onProductClick?: (productId: string) => void;
}

export function BlogPage({ onBack, onProductClick }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const allPosts = getBlogPosts();
  const filteredPosts = selectedCategory === 'all' 
    ? (searchQuery ? searchBlogPosts(searchQuery) : allPosts)
    : getBlogPostsByCategory(selectedCategory);

  const handleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(postId)) {
        newLiked.delete(postId);
      } else {
        newLiked.add(postId);
      }
      return newLiked;
    });
  };

  const handleShare = (post: BlogPost) => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href
      });
    }
  };

  if (selectedPost) {
    return <BlogPostDetail post={selectedPost} onBack={() => setSelectedPost(null)} onLike={handleLike} onShare={handleShare} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <Button 
              onClick={onBack} 
              variant="outline" 
              className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513]/5"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-4xl font-bold gradient-text">Trending Closet Blog</h1>
              <p className="text-[#8B4513]/70 mt-2">Fashion insights, style guides, and industry trends</p>
            </div>
          </div>
        </motion.div>

        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mb-12 overflow-hidden rounded-2xl"
        >
          <div className="relative h-80 bg-gradient-to-r from-[#8B4513] via-[#A0522D] to-[#D2691E]">
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 flex items-center justify-center text-center">
              <div className="text-white space-y-4">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-5xl font-bold"
                >
                  Fashion Forward
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-xl max-w-2xl"
                >
                  Discover the latest trends, styling tips, and industry insights from our fashion experts
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  <Button 
                    size="lg"
                    className="bg-white text-[#8B4513] hover:bg-white/90 mt-4"
                  >
                    Explore Articles
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white/20 rounded-full" />
            <div className="absolute bottom-10 right-10 w-16 h-16 border-2 border-white/20 rounded-full" />
            <div className="absolute top-1/2 right-20 w-12 h-12 border-2 border-white/20 rounded-full" />
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-8"
        >
          <Card className="luxury-card">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B4513]/50" />
                  <Input
                    placeholder="Search articles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 border-[#8B4513]/20 focus:ring-[#8B4513]"
                  />
                </div>
                
                {/* Category Filters */}
                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant={selectedCategory === 'all' ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory('all')}
                    className={selectedCategory === 'all' 
                      ? 'bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white' 
                      : 'border-[#8B4513]/20 text-[#8B4513] hover:bg-[#8B4513]/5'
                    }
                  >
                    All Articles
                  </Button>
                  {blogCategories.map((category) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? 'default' : 'outline'}
                      onClick={() => setSelectedCategory(category.id)}
                      className={selectedCategory === category.id 
                        ? 'bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white' 
                        : 'border-[#8B4513]/20 text-[#8B4513] hover:bg-[#8B4513]/5'
                      }
                    >
                      {category.name}
                      <Badge variant="secondary" className="ml-2 text-xs">
                        {category.count}
                      </Badge>
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Featured Article */}
        {filteredPosts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mb-12"
          >
            <Card className="luxury-card overflow-hidden group cursor-pointer">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative h-80 lg:h-auto">
                  <ImageWithFallback
                    src={filteredPosts[0].featuredImage}
                    alt={filteredPosts[0].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <Badge className="absolute top-4 left-4 bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white">
                    Featured
                  </Badge>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-[#8B4513]/70">
                      <Calendar className="w-4 h-4" />
                      {new Date(filteredPosts[0].publishedAt).toLocaleDateString()}
                      <span>•</span>
                      <Clock className="w-4 h-4" />
                      {filteredPosts[0].readTime} min read
                    </div>
                    
                    <h2 className="text-3xl font-bold text-[#8B4513] group-hover:text-[#A0522D] transition-colors">
                      {filteredPosts[0].title}
                    </h2>
                    
                    <p className="text-[#8B4513]/80 text-lg leading-relaxed">
                      {filteredPosts[0].excerpt}
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <ImageWithFallback
                          src={filteredPosts[0].author.avatar || '/api/placeholder/32/32'}
                          alt={filteredPosts[0].author.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <span className="text-sm text-[#8B4513]/70">{filteredPosts[0].author.name}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-[#8B4513]/70">
                        <Eye className="w-4 h-4" />
                        {filteredPosts[0].views.toLocaleString()}
                        <Heart className="w-4 h-4" />
                        {filteredPosts[0].likes}
                      </div>
                    </div>
                    
                    <Button 
                      onClick={() => setSelectedPost(filteredPosts[0])}
                      className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white w-fit"
                    >
                      Read Full Article
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Articles Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredPosts.slice(1).map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
            >
              <Card className="luxury-card group cursor-pointer h-full">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge 
                      className="text-white text-xs"
                      style={{ backgroundColor: blogCategories.find(c => c.id === post.category)?.color }}
                    >
                      {blogCategories.find(c => c.id === post.category)?.name}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3 flex gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="w-8 h-8 p-0 bg-white/80 hover:bg-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLike(post.id);
                      }}
                    >
                      <Heart 
                        className={`w-4 h-4 ${likedPosts.has(post.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
                      />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="w-8 h-8 p-0 bg-white/80 hover:bg-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleShare(post);
                      }}
                    >
                      <Share2 className="w-4 h-4 text-gray-600" />
                    </Button>
                  </div>
                </div>
                
                <CardContent className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-sm text-[#8B4513]/70 mb-3">
                    <Calendar className="w-4 h-4" />
                    {new Date(post.publishedAt).toLocaleDateString()}
                    <span>•</span>
                    <Clock className="w-4 h-4" />
                    {post.readTime} min read
                  </div>
                  
                  <h3 className="text-xl font-semibold text-[#8B4513] mb-3 group-hover:text-[#A0522D] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-[#8B4513]/80 mb-4 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ImageWithFallback
                        src={post.author.avatar || '/api/placeholder/24/24'}
                        alt={post.author.name}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm text-[#8B4513]/70">{post.author.name}</span>
                    </div>
                    
                    <Button 
                      size="sm"
                      variant="ghost"
                      onClick={() => setSelectedPost(post)}
                      className="text-[#8B4513] hover:text-[#A0522D] hover:bg-[#8B4513]/5"
                    >
                      Read More
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-16"
        >
          <Card className="luxury-card overflow-hidden">
            <div className="bg-gradient-to-r from-[#8B4513] via-[#A0522D] to-[#D2691E] p-8 text-white text-center">
              <h2 className="text-3xl font-bold mb-4">Stay Fashion Forward</h2>
              <p className="text-xl mb-6 opacity-90">
                Subscribe to our newsletter for the latest fashion trends, style tips, and exclusive content
              </p>
              <div className="flex gap-2 max-w-md mx-auto">
                <Input
                  placeholder="Enter your email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                />
                <Button className="bg-white text-[#8B4513] hover:bg-white/90">
                  Subscribe
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

// Blog Post Detail Component
function BlogPostDetail({ 
  post, 
  onBack, 
  onLike, 
  onShare 
}: { 
  post: BlogPost; 
  onBack: () => void; 
  onLike: (postId: string) => void;
  onShare: (post: BlogPost) => void;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button 
            onClick={onBack} 
            variant="outline" 
            className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513]/5 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Button>
          
          <div className="space-y-4">
            <Badge 
              className="text-white"
              style={{ backgroundColor: blogCategories.find(c => c.id === post.category)?.color }}
            >
              {blogCategories.find(c => c.id === post.category)?.name}
            </Badge>
            
            <h1 className="text-4xl md:text-5xl font-bold gradient-text leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-6 text-[#8B4513]/70">
              <div className="flex items-center gap-2">
                <ImageWithFallback
                  src={post.author.avatar || '/api/placeholder/40/40'}
                  alt={post.author.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-medium">{post.author.name}</p>
                  <p className="text-sm">{new Date(post.publishedAt).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime} min read
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {post.views.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  {post.likes}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Featured Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <ImageWithFallback
            src={post.featuredImage}
            alt={post.title}
            className="w-full h-96 object-cover rounded-2xl"
          />
        </motion.div>

        {/* Content */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="prose prose-lg max-w-none"
        >
          <div 
            className="text-[#8B4513] leading-relaxed whitespace-pre-line"
            dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}
          />
        </motion.article>

        {/* Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 pt-8 border-t border-[#8B4513]/10"
        >
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="border-[#8B4513]/20 text-[#8B4513]">
                <Tag className="w-3 h-3 mr-1" />
                {tag}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* Share */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <Button
              onClick={() => onLike(post.id)}
              variant="outline"
              className="border-[#8B4513]/20 text-[#8B4513] hover:bg-[#8B4513]/5"
            >
              <Heart className="w-4 h-4 mr-2" />
              Like Article
            </Button>
            
            <Button
              onClick={() => onShare(post)}
              variant="outline"
              className="border-[#8B4513]/20 text-[#8B4513] hover:bg-[#8B4513]/5"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#8B4513]/70">Share on:</span>
            <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
              <Facebook className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
              <Twitter className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="ghost" className="w-8 h-8 p-0">
              <Instagram className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}