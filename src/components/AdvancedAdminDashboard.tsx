import React, { useState, useRef, useCallback } from 'react';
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
  Video, RotateCcw, Zap, Target, Sparkles, Shield, LogOut, Store,
  ShoppingBag, Laptop, Smartphone, Monitor, Archive,
  TrendingDown, Heart, ThumbsUp, X, Check, PlusCircle, MinusCircle
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';
import { Product, sampleProducts, categories, ProductReview, StockMovement } from '../utils/productData';
import { BlogPost, sampleBlogPosts, blogCategories } from '../utils/blogData';
import { AdminSession, getCurrentSession, logoutAdmin, hasPermission } from '../utils/adminAuth';

interface AdvancedAdminDashboardProps {
  onBack: () => void;
  session: AdminSession;
  onLogout: () => void;
}

interface FileUpload {
  file: File;
  preview: string;
  type: 'image' | 'video';
  name: string;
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
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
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

interface CustomerData {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  status: 'active' | 'inactive';
  segment: 'vip' | 'regular' | 'new';
}

interface OrderData {
  id: string;
  customerName: string;
  customerEmail: string;
  items: any[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  orderDate: string;
  deliveryDate?: string;
}

interface AnalyticsData {
  totalSales: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  salesGrowth: number;
  orderGrowth: number;
  customerGrowth: number;
  topProducts: any[];
  recentOrders: OrderData[];
}

const mockCustomers: CustomerData[] = [
  {
    id: 'cust-1',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 9876543210',
    totalOrders: 8,
    totalSpent: 45600,
    lastOrderDate: '2024-01-15',
    status: 'active',
    segment: 'vip'
  },
  {
    id: 'cust-2',
    name: 'Rahul Kumar',
    email: 'rahul.kumar@email.com',
    phone: '+91 9876543211',
    totalOrders: 3,
    totalSpent: 12400,
    lastOrderDate: '2024-01-12',
    status: 'active',
    segment: 'regular'
  },
  {
    id: 'cust-3',
    name: 'Anita Rao',
    email: 'anita.rao@email.com',
    phone: '+91 9876543212',
    totalOrders: 1,
    totalSpent: 3999,
    lastOrderDate: '2024-01-10',
    status: 'active',
    segment: 'new'
  }
];

const mockOrders: OrderData[] = [
  {
    id: 'order-1',
    customerName: 'Priya Sharma',
    customerEmail: 'priya.sharma@email.com',
    items: [{ name: 'Royal Silk Saree', quantity: 1, price: 12999 }],
    total: 12999,
    status: 'delivered',
    orderDate: '2024-01-15',
    deliveryDate: '2024-01-18'
  },
  {
    id: 'order-2',
    customerName: 'Rahul Kumar',
    customerEmail: 'rahul.kumar@email.com',
    items: [{ name: 'Designer Lehenga', quantity: 1, price: 24999 }],
    total: 24999,
    status: 'shipped',
    orderDate: '2024-01-14'
  },
  {
    id: 'order-3',
    customerName: 'Anita Rao',
    customerEmail: 'anita.rao@email.com',
    items: [{ name: 'Cotton Kurti', quantity: 2, price: 1999 }],
    total: 3998,
    status: 'confirmed',
    orderDate: '2024-01-13'
  }
];

const mockAnalytics: AnalyticsData = {
  totalSales: 125600,
  totalOrders: 45,
  totalCustomers: 28,
  totalProducts: 12,
  salesGrowth: 15.6,
  orderGrowth: 12.3,
  customerGrowth: 8.9,
  topProducts: sampleProducts.slice(0, 5),
  recentOrders: mockOrders
};

export function AdvancedAdminDashboard({ onBack, session, onLogout }: AdvancedAdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [customers, setCustomers] = useState<CustomerData[]>(mockCustomers);
  const [orders, setOrders] = useState<OrderData[]>(mockOrders);
  const [analytics, setAnalytics] = useState<AnalyticsData>(mockAnalytics);
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [editingBlog, setEditingBlog] = useState<string | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const [productForm, setProductForm] = useState<ProductForm>({
    name: '',
    description: '',
    price: 0,
    originalPrice: 0,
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
    },
    seoTitle: '',
    seoDescription: '',
    keywords: []
  });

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

  // File upload handlers
  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      if (type === 'image' && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newFile: FileUpload = {
            file,
            preview: e.target?.result as string,
            type: 'image',
            name: file.name
          };
          setProductForm(prev => ({
            ...prev,
            uploadedImages: [...prev.uploadedImages, newFile]
          }));
        };
        reader.readAsDataURL(file);
      } else if (type === 'video' && file.type.startsWith('video/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const newFile: FileUpload = {
            file,
            preview: e.target?.result as string,
            type: 'video',
            name: file.name
          };
          setProductForm(prev => ({
            ...prev,
            uploadedVideos: [...prev.uploadedVideos, newFile]
          }));
        };
        reader.readAsDataURL(file);
      }
    });
  }, []);

  const removeUploadedFile = (index: number, type: 'image' | 'video') => {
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
  };

  // Product management
  const saveProduct = () => {
    const product: Product = {
      id: editingProduct || `product-${Date.now()}`,
      name: productForm.name,
      description: productForm.description,
      price: productForm.price,
      originalPrice: productForm.originalPrice,
      image: productForm.uploadedImages[0]?.preview || '',
      images: productForm.uploadedImages.map(img => img.preview),
      videos: productForm.uploadedVideos.map(vid => vid.preview),
      category: productForm.category,
      subcategory: productForm.subcategory,
      has360View: productForm.has360View,
      has3DView: productForm.has3DView,
      isBestSeller: productForm.isBestSeller,
      isNew: productForm.isNew,
      occasion: productForm.occasion,
      fabric: productForm.fabric,
      color: productForm.colors[0] || '',
      colors: productForm.colors,
      sizes: productForm.sizes,
      rating: 0,
      reviews: [],
      reviewCount: 0,
      inStock: productForm.stockCount > 0,
      stockCount: productForm.stockCount,
      soldCount: 0,
      brand: productForm.brand,
      sku: productForm.sku,
      care: productForm.care,
      features: productForm.features,
      dateAdded: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
      publishedOnMarketplaces: productForm.publishToMarketplaces,
      seoTitle: productForm.seoTitle,
      seoDescription: productForm.seoDescription,
      keywords: productForm.keywords
    };

    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct ? product : p));
      toast.success('Product updated successfully!');
    } else {
      setProducts(prev => [...prev, product]);
      toast.success('Product added successfully!');
    }

    // Simulate marketplace publishing
    if (productForm.publishToMarketplaces.amazon || 
        productForm.publishToMarketplaces.flipkart || 
        productForm.publishToMarketplaces.meesho) {
      toast.success('Product publishing to marketplaces initiated!');
    }

    resetProductForm();
  };

  const resetProductForm = () => {
    setProductForm({
      name: '',
      description: '',
      price: 0,
      originalPrice: 0,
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
      },
      seoTitle: '',
      seoDescription: '',
      keywords: []
    });
    setEditingProduct(null);
    setShowProductForm(false);
  };

  const editProduct = (product: Product) => {
    setProductForm({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice || 0,
      category: product.category,
      subcategory: product.subcategory || '',
      brand: product.brand || 'Trending Closet',
      sku: product.sku || '',
      stockCount: product.stockCount || 0,
      sizes: product.sizes || [],
      colors: product.colors || [],
      fabric: product.fabric || '',
      occasion: product.occasion || '',
      care: product.care || [],
      features: product.features || [],
      uploadedImages: product.images?.map((img, index) => ({
        file: new File([], `image-${index}`),
        preview: img,
        type: 'image' as const,
        name: `image-${index}`
      })) || [],
      uploadedVideos: product.videos?.map((vid, index) => ({
        file: new File([], `video-${index}`),
        preview: vid,
        type: 'video' as const,
        name: `video-${index}`
      })) || [],
  has360View: !!product.has360View,
  has3DView: !!product.has3DView,
      isNew: product.isNew || false,
      isBestSeller: product.isBestSeller || false,
      publishToMarketplaces: product.publishedOnMarketplaces || {
        amazon: false,
        flipkart: false,
        meesho: false
      },
      seoTitle: product.seoTitle || '',
      seoDescription: product.seoDescription || '',
      keywords: product.keywords || []
    });
    setEditingProduct(product.id);
    setShowProductForm(true);
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    toast.success('Product deleted successfully!');
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderData['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    toast.success(`Order ${orderId} status updated to ${newStatus}`);
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesStock = stockFilter === 'all' || 
                        (stockFilter === 'in-stock' && product.inStock) ||
                        (stockFilter === 'low-stock' && product.stockCount && product.stockCount < 10) ||
                        (stockFilter === 'out-of-stock' && !product.inStock);
    
    return matchesSearch && matchesCategory && matchesStock;
  });

  const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-xl p-6 shadow-lg border border-gray-100"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <div className={`flex items-center mt-2 text-sm ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? <ArrowUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
              {Math.abs(change)}%
            </div>
          )}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] to-[#FFFEF7]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back to Website
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Welcome back, {session.user.username}</p>    
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-600"
            >
              <Bell className="w-4 h-4 mr-2" />
              Notifications
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="text-red-600 hover:text-red-700"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-white border border-gray-200">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
              <BarChart3 className="w-4 h-4 mr-2" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="products" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
              <Package className="w-4 h-4 mr-2" />
              Products
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="customers" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              Customers
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
              <TrendingUp className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="blogs" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
              <FileText className="w-4 h-4 mr-2" />
              Blogs
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total Sales"
                value={`₹${analytics.totalSales.toLocaleString()}`}
                change={analytics.salesGrowth}
                icon={DollarSign}
                color="bg-green-500"
              />
              <StatCard
                title="Total Orders"
                value={analytics.totalOrders}
                change={analytics.orderGrowth}
                icon={ShoppingCart}
                color="bg-blue-500"
              />
              <StatCard
                title="Total Customers"
                value={analytics.totalCustomers}
                change={analytics.customerGrowth}
                icon={Users}
                color="bg-purple-500"
              />
              <StatCard
                title="Total Products"
                value={analytics.totalProducts}
                icon={Package}
                color="bg-[#8B4513]"
              />
            </div>

            {/* Recent Orders */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium">{order.customerName}</p>
                        <p className="text-sm text-gray-600">{order.items.length} items • ₹{order.total}</p>
                      </div>
                      <Badge 
                        variant={order.status === 'delivered' ? 'default' : 
                               order.status === 'shipped' ? 'secondary' : 'outline'}
                      >
                        {order.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Product Management</h2>
              <Button 
                onClick={() => setShowProductForm(true)}
                className="bg-[#8B4513] hover:bg-[#A0522D] text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            </div>

            {/* Filters */}
            <Card>
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map(cat => (
                        <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={stockFilter} onValueChange={setStockFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Stock Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Products</SelectItem>
                      <SelectItem value="in-stock">In Stock</SelectItem>
                      <SelectItem value="low-stock">Low Stock</SelectItem>
                      <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    More Filters
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Products Table */}
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Marketplaces</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProducts.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <ImageWithFallback
                              src={product.image}
                              alt={product.name}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div>
                              <p className="font-medium">{product.name}</p>
                              <p className="text-sm text-gray-600">{product.sku}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell>₹{product.price.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={product.stockCount && product.stockCount > 10 ? 'default' : 
                                   product.stockCount && product.stockCount > 0 ? 'secondary' : 'destructive'}
                          >
                            {product.stockCount || 0}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={product.inStock ? 'default' : 'destructive'}>
                            {product.inStock ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1">
                            {product.publishedOnMarketplaces?.amazon && (
                              <Badge variant="outline" className="text-xs">Amazon</Badge>
                            )}
                            {product.publishedOnMarketplaces?.flipkart && (
                              <Badge variant="outline" className="text-xs">Flipkart</Badge>
                            )}
                            {product.publishedOnMarketplaces?.meesho && (
                              <Badge variant="outline" className="text-xs">Meesho</Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => editProduct(product)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteProduct(product.id)}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Order Management</h2>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Orders
              </Button>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{order.customerName}</p>
                            <p className="text-sm text-gray-600">{order.customerEmail}</p>
                          </div>
                        </TableCell>
                        <TableCell>{order.items.length} items</TableCell>
                        <TableCell>₹{order.total.toLocaleString()}</TableCell>
                        <TableCell>
                          <Select 
                            value={order.status} 
                            onValueChange={(value) => updateOrderStatus(order.id, value as OrderData['status'])}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="confirmed">Confirmed</SelectItem>
                              <SelectItem value="shipped">Shipped</SelectItem>
                              <SelectItem value="delivered">Delivered</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>{order.orderDate}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Customer Management</h2>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Customers
              </Button>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Segment</TableHead>
                      <TableHead>Orders</TableHead>
                      <TableHead>Total Spent</TableHead>
                      <TableHead>Last Order</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {customers.map((customer) => (
                      <TableRow key={customer.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{customer.name}</p>
                            <p className="text-sm text-gray-600">{customer.email}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={customer.segment === 'vip' ? 'default' : 
                                   customer.segment === 'regular' ? 'secondary' : 'outline'}
                          >
                            {customer.segment.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell>{customer.totalOrders}</TableCell>
                        <TableCell>₹{customer.totalSpent.toLocaleString()}</TableCell>
                        <TableCell>{customer.lastOrderDate}</TableCell>
                        <TableCell>
                          <Badge variant={customer.status === 'active' ? 'default' : 'secondary'}>
                            {customer.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MessageSquare className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-xl font-bold">Analytics & Reports</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analytics.topProducts.map((product, index) => (
                      <div key={product.id} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-medium">{product.name}</p>
                            <p className="text-sm text-gray-600">{product.soldCount || 0} sold</p>
                          </div>
                        </div>
                        <Badge>₹{product.price.toLocaleString()}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium">New order received</p>
                        <p className="text-sm text-gray-600">Order #ORD-001 for ₹12,999</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Package className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Product added</p>
                        <p className="text-sm text-gray-600">Royal Silk Saree added to inventory</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="w-5 h-5 text-yellow-600" />
                      <div>
                        <p className="font-medium">New review</p>
                        <p className="text-sm text-gray-600">5-star review for Designer Lehenga</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Blogs Tab */}
          <TabsContent value="blogs" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Blog Management</h2>
              <Button 
                onClick={() => setShowBlogForm(true)}
                className="bg-[#8B4513] hover:bg-[#A0522D] text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Blog Post
              </Button>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sampleBlogPosts.map((blog) => (
                      <TableRow key={blog.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{blog.title}</p>
                            <p className="text-sm text-gray-600 line-clamp-1">{blog.excerpt}</p>
                          </div>
                        </TableCell>
                        <TableCell>{blog.category}</TableCell>
                        <TableCell>
                          <Badge variant="default">Published</Badge>
                        </TableCell>
                        <TableCell>{blog.publishedAt}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Product Form Modal */}
      <AnimatePresence>
        {showProductForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </h3>
                  <Button
                    variant="ghost"
                    onClick={resetProductForm}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Product Name</Label>
                    <Input
                      id="name"
                      value={productForm.name}
                      onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter product name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      value={productForm.sku}
                      onChange={(e) => setProductForm(prev => ({ ...prev, sku: e.target.value }))}
                      placeholder="Enter SKU"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={productForm.description}
                    onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Enter product description"
                    rows={3}
                  />
                </div>

                {/* Price and Category */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <Label htmlFor="price">Price (₹)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={productForm.price}
                      onChange={(e) => setProductForm(prev => ({ ...prev, price: Number(e.target.value) }))}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="originalPrice">Original Price (₹)</Label>
                    <Input
                      id="originalPrice"
                      type="number"
                      value={productForm.originalPrice}
                      onChange={(e) => setProductForm(prev => ({ ...prev, originalPrice: Number(e.target.value) }))}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={productForm.category} onValueChange={(value) => setProductForm(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="stockCount">Stock Count</Label>
                    <Input
                      id="stockCount"
                      type="number"
                      value={productForm.stockCount}
                      onChange={(e) => setProductForm(prev => ({ ...prev, stockCount: Number(e.target.value) }))}
                      placeholder="0"
                    />
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                  <Label>Product Images</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'image')}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Images
                    </Button>
                    
                    {productForm.uploadedImages.length > 0 && (
                      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mt-4">
                        {productForm.uploadedImages.map((file, index) => (
                          <div key={index} className="relative">
                            <img
                              src={file.preview}
                              alt={`Upload ${index + 1}`}
                              className="w-full h-20 object-cover rounded-lg"
                            />
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              onClick={() => removeUploadedFile(index, 'image')}
                              className="absolute -top-2 -right-2 w-6 h-6 p-0"
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Video Upload */}
                <div>
                  <Label>Product Videos</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                    <input
                      ref={videoInputRef}
                      type="file"
                      multiple
                      accept="video/*"
                      onChange={(e) => handleFileUpload(e, 'video')}
                      className="hidden"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => videoInputRef.current?.click()}
                      className="w-full"
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Upload Videos
                    </Button>
                    
                    {productForm.uploadedVideos.length > 0 && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
                        {productForm.uploadedVideos.map((file, index) => (
                          <div key={index} className="relative">
                            <video
                              src={file.preview}
                              className="w-full h-20 object-cover rounded-lg"
                              controls
                            />
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              onClick={() => removeUploadedFile(index, 'video')}
                              className="absolute -top-2 -right-2 w-6 h-6 p-0"
                            >
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Advanced Features */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={productForm.has360View}
                      onCheckedChange={(checked) => setProductForm(prev => ({ ...prev, has360View: checked }))}
                    />
                    <Label>360° View</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={productForm.has3DView}
                      onCheckedChange={(checked) => setProductForm(prev => ({ ...prev, has3DView: checked }))}
                    />
                    <Label>3D View</Label>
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
                <div>
                  <Label>Publish to Marketplaces</Label>
                  <div className="grid grid-cols-3 gap-4 mt-2">
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={productForm.publishToMarketplaces.amazon}
                        onCheckedChange={(checked) => setProductForm(prev => ({ 
                          ...prev, 
                          publishToMarketplaces: { ...prev.publishToMarketplaces, amazon: checked }
                        }))}
                      />
                      <Label>Amazon</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={productForm.publishToMarketplaces.flipkart}
                        onCheckedChange={(checked) => setProductForm(prev => ({ 
                          ...prev, 
                          publishToMarketplaces: { ...prev.publishToMarketplaces, flipkart: checked }
                        }))}
                      />
                      <Label>Flipkart</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={productForm.publishToMarketplaces.meesho}
                        onCheckedChange={(checked) => setProductForm(prev => ({ 
                          ...prev, 
                          publishToMarketplaces: { ...prev.publishToMarketplaces, meesho: checked }
                        }))}
                      />
                      <Label>Meesho</Label>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                  <Button variant="outline" onClick={resetProductForm}>
                    Cancel
                  </Button>
                  <Button onClick={saveProduct} className="bg-[#8B4513] hover:bg-[#A0522D] text-white">
                    <Save className="w-4 h-4 mr-2" />
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}