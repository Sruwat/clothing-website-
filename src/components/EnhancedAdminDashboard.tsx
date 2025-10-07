import React, { useState, useEffect } from 'react';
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
import { 
  Plus, 
  Edit, 
  Trash2, 
  Upload, 
  Save, 
  Eye, 
  Package, 
  FileText, 
  Briefcase, 
  Percent, 
  Megaphone,
  Users,
  ShoppingCart,
  TrendingUp,
  DollarSign,
  BarChart3,
  Crown,
  Star,
  ArrowUp,
  ArrowDown,
  Filter,
  Search,
  RefreshCw,
  Settings,
  Bell,
  Calendar,
  Target,
  Zap,
  Globe,
  Sparkles,
  Camera,
  Move3D
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PageTransition, FadeInSection, StaggerContainer, StaggerItem } from './PageTransition';
import { Product, sampleProducts } from '../utils/productData';

interface EnhancedAdminDashboardProps {
  onBack: () => void;
}

interface AdminStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  totalUsers: number;
  conversionRate: number;
  avgOrderValue: number;
  returningCustomers: number;
  growthRate: number;
}

interface OrderData {
  id: string;
  customer: string;
  products: string[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  paymentMethod: string;
}

interface UserData {
  id: string;
  name: string;
  email: string;
  orders: number;
  totalSpent: number;
  joinDate: string;
  status: 'active' | 'inactive';
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
}

export function EnhancedAdminDashboard({ onBack }: EnhancedAdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState<Product[]>(sampleProducts);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    images: [],
    rating: 0,
    isNew: false,
    isBestSeller: false,
    has360View: false
  });

  // Mock data
  const [stats, setStats] = useState<AdminStats>({
    totalProducts: 156,
    totalOrders: 1247,
    totalRevenue: 2847650,
    totalUsers: 8934,
    conversionRate: 3.4,
    avgOrderValue: 2285,
    returningCustomers: 67,
    growthRate: 12.5
  });

  const [recentOrders] = useState<OrderData[]>([
    {
      id: 'ORD-001',
      customer: 'Priya Sharma',
      products: ['Silk Saree', 'Gold Earrings'],
      total: 15500,
      status: 'processing',
      date: '2024-01-15',
      paymentMethod: 'UPI'
    },
    {
      id: 'ORD-002',
      customer: 'Rahul Kumar',
      products: ['Leather Jacket', 'Denim Jeans'],
      total: 8900,
      status: 'shipped',
      date: '2024-01-14',
      paymentMethod: 'Card'
    },
    {
      id: 'ORD-003',
      customer: 'Anjali Mehta',
      products: ['Designer Handbag'],
      total: 12000,
      status: 'delivered',
      date: '2024-01-13',
      paymentMethod: 'Net Banking'
    }
  ]);

  const [topUsers] = useState<UserData[]>([
    {
      id: 'USR-001',
      name: 'Priya Sharma',
      email: 'priya@example.com',
      orders: 23,
      totalSpent: 145000,
      joinDate: '2023-06-15',
      status: 'active',
      tier: 'platinum'
    },
    {
      id: 'USR-002',
      name: 'Rahul Kumar',
      email: 'rahul@example.com',
      orders: 18,
      totalSpent: 89000,
      joinDate: '2023-08-22',
      status: 'active',
      tier: 'gold'
    }
  ]);

  const handleSaveProduct = () => {
    if (newProduct.name && newProduct.price) {
      const product: Product = {
        id: `prod-${Date.now()}`,
        name: newProduct.name!,
        description: newProduct.description || '',
        price: newProduct.price!,
        originalPrice: newProduct.originalPrice,
        category: newProduct.category!,
        image: newProduct.image || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8',
        images: newProduct.images || [],
        rating: newProduct.rating || 0,
        isNew: newProduct.isNew || false,
        isBestSeller: newProduct.isBestSeller || false,
        has360View: newProduct.has360View || false,
        isTrending: false,
        reviews: [],
        reviewCount: 0,
        inStock: false
      };
      
      setProducts(prev => [product, ...prev]);
      setNewProduct({
        name: '',
        description: '',
        price: 0,
        category: '',
        image: '',
        images: [],
        rating: 0,
        isNew: false,
        isBestSeller: false,
        has360View: false
      });
    }
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-orange-100 text-orange-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum': return 'bg-purple-100 text-purple-800';
      case 'gold': return 'bg-yellow-100 text-yellow-800';
      case 'silver': return 'bg-gray-100 text-gray-800';
      case 'bronze': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <FadeInSection>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <Button onClick={onBack} variant="outline" className="border-[#8B4513] text-[#8B4513]">
                  ← Back
                </Button>
                <div>
                  <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
                    <Crown className="w-8 h-8 text-[#D2691E]" />
                    Admin Dashboard
                    <Badge className="bg-gradient-to-r from-[#8B4513] to-[#D2691E] text-white">
                      <Sparkles className="w-4 h-4 mr-1" />
                      Pro
                    </Badge>
                  </h1>
                  <p className="text-[#8B4513]/70">Manage your luxury fashion empire</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Button
                  onClick={() => setIsLoading(!isLoading)}
                  variant="outline"
                  size="sm"
                  className="border-[#8B4513] text-[#8B4513]"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                  Refresh
                </Button>
                <div className="relative">
                  <Bell className="w-5 h-5 text-[#8B4513]" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          </FadeInSection>

          {/* Tabs */}
          <FadeInSection delay={0.2}>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
              <TabsList className="grid w-full grid-cols-6 bg-white/80 backdrop-blur-sm p-1 rounded-xl">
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
                  Users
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

              {/* Dashboard Tab */}
              <TabsContent value="dashboard">
                <div className="space-y-8">
                  {/* Stats Cards */}
                  <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                      {
                        title: 'Total Revenue',
                        value: `₹${stats.totalRevenue.toLocaleString()}`,
                        change: '+12.5%',
                        icon: DollarSign,
                        color: 'from-green-500 to-emerald-600'
                      },
                      {
                        title: 'Orders',
                        value: stats.totalOrders.toLocaleString(),
                        change: '+8.2%',
                        icon: ShoppingCart,
                        color: 'from-blue-500 to-indigo-600'
                      },
                      {
                        title: 'Products',
                        value: stats.totalProducts.toString(),
                        change: '+15.3%',
                        icon: Package,
                        color: 'from-purple-500 to-violet-600'
                      },
                      {
                        title: 'Users',
                        value: stats.totalUsers.toLocaleString(),
                        change: '+22.1%',
                        icon: Users,
                        color: 'from-orange-500 to-red-600'
                      }
                    ].map((stat, index) => (
                      <StaggerItem key={stat.title}>
                        <Card className="luxury-card overflow-hidden relative">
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
                      </StaggerItem>
                    ))}
                  </StaggerContainer>

                  {/* Recent Activity */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recent Orders */}
                    <Card className="luxury-card">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-[#8B4513]">
                          <ShoppingCart className="w-5 h-5" />
                          Recent Orders
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {recentOrders.map((order, index) => (
                            <motion.div
                              key={order.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-center justify-between p-3 bg-white/50 rounded-lg"
                            >
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <p className="font-medium text-[#8B4513]">{order.customer}</p>
                                  <Badge className={getStatusColor(order.status)}>
                                    {order.status}
                                  </Badge>
                                </div>
                                <p className="text-sm text-[#8B4513]/70">{order.products.join(', ')}</p>
                                <p className="text-sm text-[#8B4513]/70">{order.date}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-[#8B4513]">₹{order.total.toLocaleString()}</p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    {/* Top Customers */}
                    <Card className="luxury-card">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-[#8B4513]">
                          <Crown className="w-5 h-5" />
                          Top Customers
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {topUsers.map((user, index) => (
                            <motion.div
                              key={user.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-center justify-between p-3 bg-white/50 rounded-lg"
                            >
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <p className="font-medium text-[#8B4513]">{user.name}</p>
                                  <Badge className={getTierColor(user.tier)}>
                                    {user.tier}
                                  </Badge>
                                </div>
                                <p className="text-sm text-[#8B4513]/70">{user.orders} orders</p>
                              </div>
                              <div className="text-right">
                                <p className="font-bold text-[#8B4513]">₹{user.totalSpent.toLocaleString()}</p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Products Tab */}
              <TabsContent value="products">
                <div className="space-y-6">
                  {/* Product Management Header */}
                  <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B4513]/50" />
                        <Input
                          placeholder="Search products..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-9 border-[#8B4513]/20 focus:ring-[#8B4513]"
                        />
                      </div>
                      
                      <Select value={filterCategory} onValueChange={setFilterCategory}>
                        <SelectTrigger className="w-40 border-[#8B4513]/20">
                          <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(category => (
                            <SelectItem key={category} value={category}>
                              {category === 'all' ? 'All Categories' : category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <Button className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Product
                    </Button>
                  </div>

                  {/* Add New Product Form */}
                  <Card className="luxury-card">
                    <CardHeader>
                      <CardTitle className="text-[#8B4513] flex items-center gap-2">
                        <Plus className="w-5 h-5" />
                        Add New Product
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          placeholder="Product Name"
                          value={newProduct.name}
                          onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                          className="border-[#8B4513]/20"
                        />
                        <Input
                          placeholder="Price"
                          type="number"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct(prev => ({ ...prev, price: Number(e.target.value) }))}
                          className="border-[#8B4513]/20"
                        />
                        <Input
                          placeholder="Category"
                          value={newProduct.category}
                          onChange={(e) => setNewProduct(prev => ({ ...prev, category: e.target.value }))}
                          className="border-[#8B4513]/20"
                        />
                        <Input
                          placeholder="Image URL"
                          value={newProduct.image}
                          onChange={(e) => setNewProduct(prev => ({ ...prev, image: e.target.value }))}
                          className="border-[#8B4513]/20"
                        />
                        <div className="md:col-span-2">
                          <Textarea
                            placeholder="Product Description"
                            value={newProduct.description}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                            className="border-[#8B4513]/20 min-h-[100px]"
                          />
                        </div>
                        
                        {/* Feature Toggles */}
                        <div className="md:col-span-2 flex flex-wrap gap-6">
                          <div className="flex items-center space-x-2">
                            <Switch
                              checked={newProduct.isNew}
                              onCheckedChange={(checked) => setNewProduct(prev => ({ ...prev, isNew: checked }))}
                            />
                            <label className="text-sm text-[#8B4513]">New Product</label>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Switch
                              checked={newProduct.isBestSeller}
                              onCheckedChange={(checked) => setNewProduct(prev => ({ ...prev, isBestSeller: checked }))}
                            />
                            <label className="text-sm text-[#8B4513]">Best Seller</label>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Switch
                              checked={newProduct.has360View}
                              onCheckedChange={(checked) => setNewProduct(prev => ({ ...prev, has360View: checked }))}
                            />
                            <label className="text-sm text-[#8B4513] flex items-center gap-1">
                              <Move3D className="w-4 h-4" />
                              360° View
                            </label>
                          </div>
                        </div>
                        
                        <div className="md:col-span-2">
                          <Button
                            onClick={handleSaveProduct}
                            className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white w-full"
                          >
                            <Save className="w-4 h-4 mr-2" />
                            Save Product
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Products Grid */}
                  <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                      <StaggerItem key={product.id}>
                        <Card className="luxury-card group">
                          <CardContent className="p-0">
                            <div className="relative">
                              <ImageWithFallback
                                src={product.image}
                                alt={product.name}
                                className="w-full h-48 object-cover rounded-t-lg"
                              />
                              <div className="absolute top-2 right-2 flex gap-1">
                                {product.isNew && (
                                  <Badge className="bg-green-500 text-white text-xs">New</Badge>
                                )}
                                {product.isBestSeller && (
                                  <Badge className="bg-yellow-500 text-white text-xs">
                                    <Star className="w-3 h-3 mr-1" />
                                    Best
                                  </Badge>
                                )}
                                {product.has360View && (
                                  <Badge className="bg-purple-500 text-white text-xs">
                                    <Move3D className="w-3 h-3" />
                                  </Badge>
                                )}
                              </div>
                              
                              {/* Action Buttons */}
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                <Button size="sm" variant="outline" className="bg-white/90">
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="outline" className="bg-white/90">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="bg-red-500 text-white hover:bg-red-600"
                                  onClick={() => deleteProduct(product.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                            
                            <div className="p-4">
                              <h3 className="font-semibold text-[#8B4513] mb-2 line-clamp-2">
                                {product.name}
                              </h3>
                              <div className="flex items-center justify-between">
                                <span className="text-lg font-bold text-[#8B4513]">
                                  ₹{product.price.toLocaleString()}
                                </span>
                                <Badge variant="outline" className="text-xs">
                                  {product.category}
                                </Badge>
                              </div>
                              {product.rating && (
                                <div className="flex items-center gap-1 mt-2">
                                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                  <span className="text-sm text-[#8B4513]/70">{product.rating}</span>
                                </div>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </TabsContent>

              {/* Other tabs content can be added here */}
              <TabsContent value="orders">
                <Card className="luxury-card">
                  <CardHeader>
                    <CardTitle className="text-[#8B4513]">Order Management</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <ShoppingCart className="w-16 h-16 text-[#8B4513]/20 mx-auto mb-4" />
                      <p className="text-[#8B4513]/70">Order management features coming soon...</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="users">
                <Card className="luxury-card">
                  <CardHeader>
                    <CardTitle className="text-[#8B4513]">User Management</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <Users className="w-16 h-16 text-[#8B4513]/20 mx-auto mb-4" />
                      <p className="text-[#8B4513]/70">User management features coming soon...</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics">
                <Card className="luxury-card">
                  <CardHeader>
                    <CardTitle className="text-[#8B4513]">Analytics & Reports</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <BarChart3 className="w-16 h-16 text-[#8B4513]/20 mx-auto mb-4" />
                      <p className="text-[#8B4513]/70">Advanced analytics coming soon...</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings">
                <Card className="luxury-card">
                  <CardHeader>
                    <CardTitle className="text-[#8B4513]">System Settings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <Settings className="w-16 h-16 text-[#8B4513]/20 mx-auto mb-4" />
                      <p className="text-[#8B4513]/70">System settings coming soon...</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </FadeInSection>
        </div>
      </div>
    </PageTransition>
  );
}