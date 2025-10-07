import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Progress } from './ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Plus, Edit, Trash2, Upload, Save, Eye, Package, FileText, Users, ShoppingCart,
  TrendingUp, DollarSign, BarChart3, Crown, Star, ArrowUp, Filter, Search,
  RefreshCw, Settings, Bell, Calendar, Camera, Move3D, Globe, ExternalLink,
  Warehouse, UserCheck, MessageSquare, Phone, Mail, MapPin, Truck, 
  CheckCircle, AlertCircle, Clock, XCircle, Download, FileImage,
  Video, RotateCcw, Zap, Target, Sparkles, Shield, LogOut,
  ShoppingBag, Store, Laptop, Smartphone, Monitor
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';
import { Product, sampleProducts } from '../utils/productData';
import { BlogPost, sampleBlogPosts, blogCategories } from '../utils/blogData';
import { AdminSession, getCurrentSession, logoutAdmin, hasPermission } from '../utils/adminAuth';

interface ComprehensiveAdminDashboardProps {
  onBack: () => void;
  session: AdminSession;
  onLogout: () => void;
}

interface FileUpload {
  file: File;
  preview: string;
  type: 'image' | 'video';
}

interface ProductForm {
  id?: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory: string;
  brand: string;
  sku: string;
  stockCount: number;
  sizes: string[];
  colors: string[];
  fabric: string;
  occasion: string;
  care: string[];
  features: string[];
  uploadedImages: FileUpload[];
  uploadedVideos: FileUpload[];
  has360View: boolean;
  has3DView: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  publishToMarketplaces: {
    amazon: boolean;
    flipkart: boolean;
    meesho: boolean;
  };
}

interface BlogForm {
  id?: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  status: 'draft' | 'published' | 'scheduled';
  uploadedImages: FileUpload[];
  uploadedVideos: FileUpload[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export function ComprehensiveAdminDashboard({ onBack, session, onLogout }: ComprehensiveAdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(sampleBlogPosts);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  // Product Form State
  const [productForm, setProductForm] = useState<ProductForm>({
    name: '',
    description: '',
    price: 0,
    category: '',
    subcategory: '',
    brand: 'Trending Closet',
    sku: '',
    stockCount: 0,
    sizes: [],
    colors: [],
    fabric: '',
    occasion: '',
    care: [],
    features: [],
    uploadedImages: [],
    uploadedVideos: [],
    has360View: false,
    has3DView: false,
    isNew: false,
    isBestSeller: false,
    publishToMarketplaces: {
      amazon: false,
      flipkart: false,
      meesho: false
    }
  });

  // Blog Form State
  const [blogForm, setBlogForm] = useState<BlogForm>({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    tags: [],
    status: 'draft',
    uploadedImages: [],
    uploadedVideos: [],
    seoTitle: '',
    seoDescription: '',
    keywords: []
  });

  // Mock data for dashboard stats
  const [stats] = useState({
    totalRevenue: 2847650,
    totalOrders: 1247,
    totalProducts: products.length,
    totalUsers: 8934,
    totalBlogPosts: blogPosts.length,
    stockValue: 1250000,
    lowStockAlerts: 12,
    customerSatisfaction: 4.8
  });

  // File upload handlers
  const handleFileUpload = (files: FileList | null, type: 'image' | 'video', formType: 'product' | 'blog') => {
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const preview = e.target?.result as string;
        const fileUpload: FileUpload = {
          file,
          preview,
          type
        };

        if (formType === 'product') {
          if (type === 'image') {
            setProductForm(prev => ({
              ...prev,
              uploadedImages: [...prev.uploadedImages, fileUpload]
            }));
          } else {
            setProductForm(prev => ({
              ...prev,
              uploadedVideos: [...prev.uploadedVideos, fileUpload]
            }));
          }
        } else {
          if (type === 'image') {
            setBlogForm(prev => ({
              ...prev,
              uploadedImages: [...prev.uploadedImages, fileUpload]
            }));
          } else {
            setBlogForm(prev => ({
              ...prev,
              uploadedVideos: [...prev.uploadedVideos, fileUpload]
            }));
          }
        }
      };
      reader.readAsDataURL(file);
    });

    toast.success(`${type === 'image' ? 'Images' : 'Videos'} uploaded successfully!`);
  };

  // Remove uploaded file
  const removeUploadedFile = (index: number, type: 'image' | 'video', formType: 'product' | 'blog') => {
    if (formType === 'product') {
      if (type === 'image') {
        setProductForm(prev => ({
          ...prev,
          uploadedImages: prev.uploadedImages.filter((_, i) => i !== index)
        }));
      } else {
        setProductForm(prev => ({
          ...prev,
          uploadedVideos: prev.uploadedVideos.filter((_, i) => i !== index)
        }));
      }
    } else {
      if (type === 'image') {
        setBlogForm(prev => ({
          ...prev,
          uploadedImages: prev.uploadedImages.filter((_, i) => i !== index)
        }));
      } else {
        setBlogForm(prev => ({
          ...prev,
          uploadedVideos: prev.uploadedVideos.filter((_, i) => i !== index)
        }));
      }
    }
  };

  // Save product
  const handleSaveProduct = () => {
    if (!productForm.name || !productForm.price || !productForm.category) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newProduct: Product = {
      id: productForm.id || `prod-${Date.now()}`,
      name: productForm.name,
      description: productForm.description,
      price: productForm.price,
      originalPrice: productForm.originalPrice,
      category: productForm.category,
      subcategory: productForm.subcategory,
      image: productForm.uploadedImages[0]?.preview || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8',
      images: productForm.uploadedImages.map(img => img.preview),
      brand: productForm.brand,
      fabric: productForm.fabric,
      color: productForm.colors.join(', '),
      sizes: productForm.sizes,
      occasion: productForm.occasion,
      care: productForm.care,
      features: productForm.features,
      has360View: productForm.has360View,
      has3DView: productForm.has3DView,
      isNew: productForm.isNew,
      isBestSeller: productForm.isBestSeller,
      rating: 0,
      reviews: [],
      reviewCount: 0,
      inStock: productForm.stockCount > 0,
      stockCount: productForm.stockCount
    };

    if (productForm.id) {
      setProducts(prev => prev.map(p => p.id === productForm.id ? newProduct : p));
      toast.success('Product updated successfully!');
    } else {
      setProducts(prev => [newProduct, ...prev]);
      toast.success('Product added successfully!');
    }

    // Simulate marketplace publishing
    if (productForm.publishToMarketplaces.amazon || 
        productForm.publishToMarketplaces.flipkart || 
        productForm.publishToMarketplaces.meesho) {
      toast.success('Product published to selected marketplaces!');
    }

    // Reset form
    setProductForm({
      name: '',
      description: '',
      price: 0,
      category: '',
      subcategory: '',
      brand: 'Trending Closet',
      sku: '',
      stockCount: 0,
      sizes: [],
      colors: [],
      fabric: '',
      occasion: '',
      care: [],
      features: [],
      uploadedImages: [],
      uploadedVideos: [],
      has360View: false,
      has3DView: false,
      isNew: false,
      isBestSeller: false,
      publishToMarketplaces: {
        amazon: false,
        flipkart: false,
        meesho: false
      }
    });
  };

  // Save blog post
  const handleSaveBlogPost = () => {
    if (!blogForm.title || !blogForm.content || !blogForm.category) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newBlogPost: BlogPost = {
      id: blogForm.id || `blog-${Date.now()}`,
      title: blogForm.title,
      slug: blogForm.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''),
      excerpt: blogForm.excerpt,
      content: blogForm.content,
      featuredImage: blogForm.uploadedImages[0]?.preview || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8',
      images: blogForm.uploadedImages.map(img => img.preview),
      videos: blogForm.uploadedVideos.map(vid => vid.preview),
      author: {
        name: session.user.username,
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b8e5?w=100'
      },
      category: blogForm.category,
      tags: blogForm.tags,
      publishedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: blogForm.status,
      readTime: Math.ceil(blogForm.content.length / 200),
      views: 0,
      likes: 0,
      seo: {
        metaTitle: blogForm.seoTitle,
        metaDescription: blogForm.seoDescription,
        keywords: blogForm.keywords
      }
    };

    if (blogForm.id) {
      setBlogPosts(prev => prev.map(p => p.id === blogForm.id ? newBlogPost : p));
      toast.success('Blog post updated successfully!');
    } else {
      setBlogPosts(prev => [newBlogPost, ...prev]);
      toast.success('Blog post created successfully!');
    }

    // Reset form
    setBlogForm({
      title: '',
      excerpt: '',
      content: '',
      category: '',
      tags: [],
      status: 'draft',
      uploadedImages: [],
      uploadedVideos: [],
      seoTitle: '',
      seoDescription: '',
      keywords: []
    });
  };

  const handleLogout = () => {
    logoutAdmin();
    onLogout();
    toast.success('Logged out successfully');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button 
              onClick={onBack} 
              variant="outline" 
              className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513]/5"
            >
              ← Back to Website
            </Button>
            <div>
              <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
                <Crown className="w-8 h-8 text-[#D2691E]" />
                Admin Dashboard
                <Badge className="bg-gradient-to-r from-[#8B4513] to-[#D2691E] text-white">
                  <Sparkles className="w-4 h-4 mr-1" />
                  {session.user.role === 'super_admin' ? 'Super Admin' : 'Manager'}
                </Badge>
              </h1>
              <p className="text-[#8B4513]/70">
                Welcome back, {session.user.username}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              onClick={() => setIsLoading(!isLoading)}
              variant="outline"
              size="sm"
              className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513]/5"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="border-red-300 text-red-600 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Tabs Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-8 bg-white/80 backdrop-blur-sm p-1 rounded-xl">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="products" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Products
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              CRM
            </TabsTrigger>
            <TabsTrigger value="blog" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Blog
            </TabsTrigger>
            <TabsTrigger value="erp" className="flex items-center gap-2">
              <Warehouse className="w-4 h-4" />
              ERP
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Overview Tab */}
          <TabsContent value="dashboard">
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    title: 'Total Revenue',
                    value: `₹${stats.totalRevenue.toLocaleString()}`,
                    change: '+12.5%',
                    icon: DollarSign,
                    color: 'from-green-500 to-emerald-600'
                  },
                  {
                    title: 'Products',
                    value: stats.totalProducts.toString(),
                    change: '+8 new',
                    icon: Package,
                    color: 'from-blue-500 to-indigo-600'
                  },
                  {
                    title: 'Orders',
                    value: stats.totalOrders.toLocaleString(),
                    change: '+15.3%',
                    icon: ShoppingCart,
                    color: 'from-purple-500 to-violet-600'
                  },
                  {
                    title: 'Blog Posts',
                    value: stats.totalBlogPosts.toString(),
                    change: '+3 new',
                    icon: FileText,
                    color: 'from-orange-500 to-red-600'
                  }
                ].map((stat) => (
                  <Card key={stat.title} className="luxury-card overflow-hidden relative">
                    <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5`} />
                    <CardContent className="p-6 relative z-10">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-[#8B4513]/70 mb-1">{stat.title}</p>
                          <p className="text-2xl font-bold text-[#8B4513]">{stat.value}</p>
                          <div className="flex items-center gap-1 mt-2">
                            <ArrowUp className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                          </div>
                        </div>
                        <motion.div
                          className={`w-12 h-12 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                        >
                          <stat.icon className="w-6 h-6 text-white" />
                        </motion.div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Actions */}
              <Card className="luxury-card">
                <CardHeader>
                  <CardTitle className="text-[#8B4513] flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button 
                      onClick={() => setActiveTab('products')}
                      className="h-20 flex flex-col gap-2 bg-gradient-to-br from-[#8B4513] to-[#A0522D] text-white"
                    >
                      <Plus className="w-6 h-6" />
                      Add Product
                    </Button>
                    <Button 
                      onClick={() => setActiveTab('blog')}
                      variant="outline"
                      className="h-20 flex flex-col gap-2 border-[#8B4513]/20 text-[#8B4513] hover:bg-[#8B4513]/5"
                    >
                      <FileText className="w-6 h-6" />
                      New Blog Post
                    </Button>
                    <Button 
                      onClick={() => setActiveTab('orders')}
                      variant="outline"
                      className="h-20 flex flex-col gap-2 border-[#8B4513]/20 text-[#8B4513] hover:bg-[#8B4513]/5"
                    >
                      <ShoppingCart className="w-6 h-6" />
                      View Orders
                    </Button>
                    <Button 
                      onClick={() => setActiveTab('analytics')}
                      variant="outline"
                      className="h-20 flex flex-col gap-2 border-[#8B4513]/20 text-[#8B4513] hover:bg-[#8B4513]/5"
                    >
                      <BarChart3 className="w-6 h-6" />
                      Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Products Management Tab */}
          <TabsContent value="products">
            <div className="space-y-6">
              {/* Product Form */}
              <Card className="luxury-card">
                <CardHeader>
                  <CardTitle className="text-[#8B4513] flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add New Product
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Basic Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Product Name *</Label>
                      <Input
                        value={productForm.name}
                        onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter product name"
                        className="border-[#8B4513]/20"
                      />
                    </div>
                    <div>
                      <Label>SKU</Label>
                      <Input
                        value={productForm.sku}
                        onChange={(e) => setProductForm(prev => ({ ...prev, sku: e.target.value }))}
                        placeholder="Product SKU"
                        className="border-[#8B4513]/20"
                      />
                    </div>
                    <div>
                      <Label>Price *</Label>
                      <Input
                        type="number"
                        value={productForm.price}
                        onChange={(e) => setProductForm(prev => ({ ...prev, price: Number(e.target.value) }))}
                        placeholder="0"
                        className="border-[#8B4513]/20"
                      />
                    </div>
                    <div>
                      <Label>Original Price</Label>
                      <Input
                        type="number"
                        value={productForm.originalPrice || ''}
                        onChange={(e) => setProductForm(prev => ({ ...prev, originalPrice: Number(e.target.value) }))}
                        placeholder="0"
                        className="border-[#8B4513]/20"
                      />
                    </div>
                    <div>
                      <Label>Category *</Label>
                      <Select 
                        value={productForm.category} 
                        onValueChange={(value) => setProductForm(prev => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger className="border-[#8B4513]/20">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Women Ethnic">Women Ethnic</SelectItem>
                          <SelectItem value="Women Western">Women Western</SelectItem>
                          <SelectItem value="Men Ethnic">Men Ethnic</SelectItem>
                          <SelectItem value="Men Western">Men Western</SelectItem>
                          <SelectItem value="Kids">Kids</SelectItem>
                          <SelectItem value="Accessories">Accessories</SelectItem>
                          <SelectItem value="Footwear">Footwear</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Stock Count</Label>
                      <Input
                        type="number"
                        value={productForm.stockCount}
                        onChange={(e) => setProductForm(prev => ({ ...prev, stockCount: Number(e.target.value) }))}
                        placeholder="0"
                        className="border-[#8B4513]/20"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <Label>Description</Label>
                    <Textarea
                      value={productForm.description}
                      onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Product description"
                      className="border-[#8B4513]/20 min-h-[100px]"
                    />
                  </div>

                  {/* File Uploads */}
                  <div className="space-y-4">
                    <div>
                      <Label className="flex items-center gap-2">
                        <Camera className="w-4 h-4" />
                        Product Images
                      </Label>
                      <div className="flex gap-2 mt-2">
                        <Button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          variant="outline"
                          className="border-[#8B4513]/20"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Images
                        </Button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e.target.files, 'image', 'product')}
                          className="hidden"
                        />
                      </div>
                      
                      {/* Image Preview */}
                      {productForm.uploadedImages.length > 0 && (
                        <div className="grid grid-cols-4 gap-2 mt-4">
                          {productForm.uploadedImages.map((img, index) => (
                            <div key={index} className="relative group">
                              <img 
                                src={img.preview} 
                                alt={`Preview ${index + 1}`}
                                className="w-full h-20 object-cover rounded border"
                              />
                              <Button
                                type="button"
                                onClick={() => removeUploadedFile(index, 'image', 'product')}
                                size="sm"
                                variant="destructive"
                                className="absolute top-1 right-1 w-6 h-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <XCircle className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div>
                      <Label className="flex items-center gap-2">
                        <Video className="w-4 h-4" />
                        Product Videos
                      </Label>
                      <div className="flex gap-2 mt-2">
                        <Button
                          type="button"
                          onClick={() => videoInputRef.current?.click()}
                          variant="outline"
                          className="border-[#8B4513]/20"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Videos
                        </Button>
                        <input
                          ref={videoInputRef}
                          type="file"
                          multiple
                          accept="video/*"
                          onChange={(e) => handleFileUpload(e.target.files, 'video', 'product')}
                          className="hidden"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-6">
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={productForm.has360View}
                        onCheckedChange={(checked) => setProductForm(prev => ({ ...prev, has360View: checked }))}
                      />
                      <Label className="flex items-center gap-1">
                        <RotateCcw className="w-4 h-4" />
                        360° View
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={productForm.has3DView}
                        onCheckedChange={(checked) => setProductForm(prev => ({ ...prev, has3DView: checked }))}
                      />
                      <Label className="flex items-center gap-1">
                        <Move3D className="w-4 h-4" />
                        3D View
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={productForm.isNew}
                        onCheckedChange={(checked) => setProductForm(prev => ({ ...prev, isNew: checked }))}
                      />
                      <Label>New Product</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={productForm.isBestSeller}
                        onCheckedChange={(checked) => setProductForm(prev => ({ ...prev, isBestSeller: checked }))}
                      />
                      <Label>Best Seller</Label>
                    </div>
                  </div>

                  {/* Marketplace Publishing */}
                  <div className="space-y-4">
                    <Label className="flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      Publish to Marketplaces
                    </Label>
                    <div className="flex flex-wrap gap-6">
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={productForm.publishToMarketplaces.amazon}
                          onCheckedChange={(checked) => setProductForm(prev => ({
                            ...prev,
                            publishToMarketplaces: { ...prev.publishToMarketplaces, amazon: checked }
                          }))}
                        />
                        <Label className="flex items-center gap-1">
                          <ExternalLink className="w-4 h-4" />
                          Amazon
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={productForm.publishToMarketplaces.flipkart}
                          onCheckedChange={(checked) => setProductForm(prev => ({
                            ...prev,
                            publishToMarketplaces: { ...prev.publishToMarketplaces, flipkart: checked }
                          }))}
                        />
                        <Label className="flex items-center gap-1">
                          <ShoppingBag className="w-4 h-4" />
                          Flipkart
                        </Label>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={productForm.publishToMarketplaces.meesho}
                          onCheckedChange={(checked) => setProductForm(prev => ({
                            ...prev,
                            publishToMarketplaces: { ...prev.publishToMarketplaces, meesho: checked }
                          }))}
                        />
                        <Label className="flex items-center gap-1">
                          <Store className="w-4 h-4" />
                          Meesho
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Save Button */}
                  <Button
                    onClick={handleSaveProduct}
                    className="w-full bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Product
                  </Button>
                </CardContent>
              </Card>

              {/* Products List */}
              <Card className="luxury-card">
                <CardHeader>
                  <CardTitle className="text-[#8B4513]">Products ({products.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {products.slice(0, 8).map((product) => (
                      <Card key={product.id} className="group overflow-hidden">
                        <div className="relative">
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="w-full h-40 object-cover"
                          />
                          <div className="absolute top-2 right-2 flex gap-1">
                            {product.has360View && (
                              <Badge className="bg-purple-500 text-white text-xs">
                                <RotateCcw className="w-3 h-3" />
                              </Badge>
                            )}
                            {product.isNew && (
                              <Badge className="bg-green-500 text-white text-xs">New</Badge>
                            )}
                          </div>
                        </div>
                        <div className="p-3">
                          <h3 className="font-medium text-sm line-clamp-2 mb-2">{product.name}</h3>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#8B4513]">₹{product.price.toLocaleString()}</span>
                            <Badge variant="outline" className="text-xs">{product.category}</Badge>
                          </div>
                          <div className="flex gap-1 mt-2">
                            <Button size="sm" variant="outline" className="flex-1">
                              <Edit className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1">
                              <Eye className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="destructive" className="flex-1">
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Blog Management Tab */}
          <TabsContent value="blog">
            <div className="space-y-6">
              {/* Blog Post Form */}
              <Card className="luxury-card">
                <CardHeader>
                  <CardTitle className="text-[#8B4513] flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Create New Blog Post
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <Label>Title *</Label>
                      <Input
                        value={blogForm.title}
                        onChange={(e) => setBlogForm(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Blog post title"
                        className="border-[#8B4513]/20"
                      />
                    </div>
                    
                    <div>
                      <Label>Category *</Label>
                      <Select 
                        value={blogForm.category} 
                        onValueChange={(value) => setBlogForm(prev => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger className="border-[#8B4513]/20">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {blogCategories.map(cat => (
                            <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label>Status</Label>
                      <Select 
                        value={blogForm.status} 
                        onValueChange={(value) => setBlogForm(prev => ({ ...prev, status: value as any }))}
                      >
                        <SelectTrigger className="border-[#8B4513]/20">
                          <SelectValue placeholder="Post status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Draft</SelectItem>
                          <SelectItem value="published">Published</SelectItem>
                          <SelectItem value="scheduled">Scheduled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label>Excerpt</Label>
                    <Textarea
                      value={blogForm.excerpt}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, excerpt: e.target.value }))}
                      placeholder="Brief description of the blog post"
                      className="border-[#8B4513]/20"
                    />
                  </div>

                  <div>
                    <Label>Content *</Label>
                    <Textarea
                      value={blogForm.content}
                      onChange={(e) => setBlogForm(prev => ({ ...prev, content: e.target.value }))}
                      placeholder="Write your blog post content here..."
                      className="border-[#8B4513]/20 min-h-[200px]"
                    />
                  </div>

                  {/* Blog Media Uploads */}
                  <div className="space-y-4">
                    <div>
                      <Label>Blog Images</Label>
                      <Button
                        type="button"
                        onClick={() => {
                          const input = document.createElement('input');
                          input.type = 'file';
                          input.multiple = true;
                          input.accept = 'image/*';
                          input.onchange = (e) => handleFileUpload((e.target as HTMLInputElement).files, 'image', 'blog');
                          input.click();
                        }}
                        variant="outline"
                        className="mt-2 border-[#8B4513]/20"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Blog Images
                      </Button>
                    </div>
                  </div>

                  <Button
                    onClick={handleSaveBlogPost}
                    className="w-full bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Blog Post
                  </Button>
                </CardContent>
              </Card>

              {/* Blog Posts List */}
              <Card className="luxury-card">
                <CardHeader>
                  <CardTitle className="text-[#8B4513]">Blog Posts ({blogPosts.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {blogPosts.slice(0, 5).map((post) => (
                      <div key={post.id} className="flex items-center gap-4 p-4 border border-[#8B4513]/10 rounded-lg">
                        <ImageWithFallback
                          src={post.featuredImage}
                          alt={post.title}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-[#8B4513] line-clamp-1">{post.title}</h3>
                          <p className="text-sm text-[#8B4513]/70 line-clamp-2">{post.excerpt}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline">{post.category}</Badge>
                            <Badge className={
                              post.status === 'published' ? 'bg-green-100 text-green-800' :
                              post.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-blue-100 text-blue-800'
                            }>
                              {post.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="text-[#8B4513] flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Order Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Order management system with tracking, status updates, and customer communication.
                    </AlertDescription>
                  </Alert>
                  <div className="text-center py-8 text-[#8B4513]/70">
                    Order management features will be implemented here
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* CRM Tab */}
          <TabsContent value="users">
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="text-[#8B4513] flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Customer Relationship Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Alert>
                    <UserCheck className="h-4 w-4" />
                    <AlertDescription>
                      Comprehensive CRM system for managing customer relationships and support.
                    </AlertDescription>
                  </Alert>
                  <div className="text-center py-8 text-[#8B4513]/70">
                    CRM features will be implemented here
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ERP Tab */}
          <TabsContent value="erp">
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="text-[#8B4513] flex items-center gap-2">
                  <Warehouse className="w-5 h-5" />
                  Enterprise Resource Planning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Alert>
                    <Target className="h-4 w-4" />
                    <AlertDescription>
                      Inventory management, stock tracking, and supply chain optimization.
                    </AlertDescription>
                  </Alert>
                  <div className="text-center py-8 text-[#8B4513]/70">
                    ERP features will be implemented here
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="text-[#8B4513] flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Business Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Alert>
                    <BarChart3 className="h-4 w-4" />
                    <AlertDescription>
                      Sales analytics, customer insights, and business intelligence dashboards.
                    </AlertDescription>
                  </Alert>
                  <div className="text-center py-8 text-[#8B4513]/70">
                    Analytics features will be implemented here
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="text-[#8B4513] flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  System Settings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Alert>
                    <Shield className="h-4 w-4" />
                    <AlertDescription>
                      Platform configuration, user management, and security settings.
                    </AlertDescription>
                  </Alert>
                  <div className="text-center py-8 text-[#8B4513]/70">
                    Settings panel will be implemented here
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}