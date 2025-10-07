import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { 
  ArrowLeft, 
  Edit2, 
  Save, 
  MapPin, 
  Phone, 
  Mail, 
  Heart, 
  ShoppingBag, 
  Sparkles,
  TrendingUp,
  Calendar,
  Package,
  Star,
  Camera,
  Ruler,
  Palette,
  Eye,
  CreditCard,
  Truck,
  CheckCircle,
  Clock,
  Gift,
  Award,
  Target,
  Zap,
  BarChart3,
  Wallet,
  History,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { User, sampleProducts } from '../utils/productData';
import { toast } from 'sonner';

interface EnhancedUserProfileProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

interface Payment {
  id: string;
  orderId: string;
  method: string;
  amount: number;
  date: string;
  status: 'success' | 'pending' | 'failed';
  transactionId: string;
  cardLast4?: string;
}

interface OrderDetail {
  id: string;
  date: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled';
  total: number;
  items: Array<{
    id: string;
    name: string;
    image: string;
    price: number;
    quantity: number;
    size?: string;
    color?: string;
  }>;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    pincode: string;
  };
  trackingNumber?: string;
  estimatedDelivery?: string;
  actualDelivery?: string;
  payment: Payment;
}

export function EnhancedUserProfile({ user, onBack, onUpdateUser }: EnhancedUserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);
  const [activeOrderFilter, setActiveOrderFilter] = useState('all');

  // Mock comprehensive order data with payments
  const allOrders: OrderDetail[] = [
    {
      id: 'ORD-2024-001',
      date: '2024-01-15',
      status: 'delivered',
      total: 15999,
      trackingNumber: 'TN123456789',
      estimatedDelivery: '2024-01-20',
      actualDelivery: '2024-01-19',
      shippingAddress: {
        name: 'Priya Sharma',
        address: '123 MG Road, Sector 15',
        city: 'Mumbai',
        pincode: '400001'
      },
      items: [
        {
          id: 'saree-1',
          name: 'Royal Silk Saree with Golden Border',
          image: 'https://images.unsplash.com/photo-1697657898337-3a9a143f4135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzaWxrJTIwc2FyZWUlMjBlbGVnYW50JTIwZ29sZHxlbnwxfHx8fDE3NTg1NDIzMjl8MA&ixlib=rb-4.1.0&q=80&w=200',
          price: 12999,
          quantity: 1,
          size: 'Free Size',
          color: 'Maroon Gold'
        },
        {
          id: 'jewelry-1',
          name: 'Traditional Gold Necklace Set',
          image: 'https://images.unsplash.com/photo-1756483560049-e7b2208f99a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBldGhuaWMlMjBqZXdlbHJ5JTIwbmVja2xhY2V8ZW58MXx8fHwxNzU4NTQzMzUyfDA&ixlib=rb-4.1.0&q=80&w=200',
          price: 3000,
          quantity: 1
        }
      ],
      payment: {
        id: 'PAY-001',
        orderId: 'ORD-2024-001',
        method: 'Credit Card',
        amount: 15999,
        date: '2024-01-15',
        status: 'success',
        transactionId: 'TXN789012345',
        cardLast4: '4521'
      }
    },
    {
      id: 'ORD-2024-002',
      date: '2024-01-20',
      status: 'shipped',
      total: 8999,
      trackingNumber: 'TN987654321',
      estimatedDelivery: '2024-01-25',
      shippingAddress: {
        name: 'Priya Sharma',
        address: '123 MG Road, Sector 15',
        city: 'Mumbai',
        pincode: '400001'
      },
      items: [
        {
          id: 'lehenga-1',
          name: 'Designer Lehenga with Embroidery',
          image: 'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBsZWhlbmdhJTIwd2VkZGluZyUyMGRyZXNzfGVufDF8fHx8MTc1ODU0MjMzMnww&ixlib=rb-4.1.0&q=80&w=200',
          price: 8999,
          quantity: 1,
          size: 'M',
          color: 'Pink'
        }
      ],
      payment: {
        id: 'PAY-002',
        orderId: 'ORD-2024-002',
        method: 'UPI',
        amount: 8999,
        date: '2024-01-20',
        status: 'success',
        transactionId: 'UPI567890123'
      }
    },
    {
      id: 'ORD-2024-003',
      date: '2024-01-22',
      status: 'pending',
      total: 3999,
      estimatedDelivery: '2024-01-28',
      shippingAddress: {
        name: 'Priya Sharma',
        address: '123 MG Road, Sector 15',
        city: 'Mumbai',
        pincode: '400001'
      },
      items: [
        {
          id: 'kurti-1',
          name: 'Cotton Kurti with Block Print',
          image: 'https://images.unsplash.com/photo-1599584082894-52c6d8fc48c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBrdXJ0aSUyMGV0aG5pYyUyMHdlYXJ8ZW58MXx8fHwxNzU4NTQyMzM1fDA&ixlib=rb-4.1.0&q=80&w=200',
          price: 1999,
          quantity: 2,
          size: 'L',
          color: 'Blue'
        }
      ],
      payment: {
        id: 'PAY-003',
        orderId: 'ORD-2024-003',
        method: 'Net Banking',
        amount: 3999,
        date: '2024-01-22',
        status: 'pending',
        transactionId: 'NET123456789'
      }
    }
  ];

  const filteredOrders = allOrders.filter(order => {
    if (activeOrderFilter === 'all') return true;
    return order.status === activeOrderFilter;
  });

  const allPayments = allOrders.map(order => order.payment);
  const totalSpent = allOrders.reduce((sum, order) => sum + order.total, 0);
  const successfulOrders = allOrders.filter(order => order.status === 'delivered').length;

  const wishlistItems = sampleProducts.filter(product => 
    user.wishlist?.includes(product.id)
  );

  const handleSave = () => {
    onUpdateUser(editedUser);
    setIsEditing(false);
    toast.success('Profile updated!', {
      description: 'Your profile information has been saved successfully.',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800 border-green-200';
      case 'shipped': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'out-for-delivery': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'confirmed': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'pending': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle className="h-4 w-4" />;
      case 'shipped': return <Truck className="h-4 w-4" />;
      case 'out-for-delivery': return <Package className="h-4 w-4" />;
      case 'confirmed': return <Clock className="h-4 w-4" />;
      case 'pending': return <RefreshCw className="h-4 w-4" />;
      case 'cancelled': return <Clock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const loyaltyPoints = successfulOrders * 100;
  const membershipTier = totalSpent >= 50000 ? 'Platinum' : totalSpent >= 25000 ? 'Gold' : totalSpent >= 10000 ? 'Silver' : 'Bronze';

  const aiInsights = [
    {
      icon: TrendingUp,
      title: 'Style Preference',
      description: user.styleProfile?.dominant_style || 'Traditional Elegant',
      color: 'text-[#d4af37]'
    },
    {
      icon: Palette,
      title: 'Favorite Colors',
      description: user.styleProfile?.preferred_colors?.join(', ') || 'Maroon, Gold, Royal Blue',
      color: 'text-purple-600'
    },
    {
      icon: Calendar,
      title: 'Shopping Pattern',
      description: 'You prefer shopping before festivals',
      color: 'text-green-600'
    },
    {
      icon: Sparkles,
      title: 'Recommendation Score',
      description: '94% match accuracy',
      color: 'text-blue-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF9F6] to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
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
              <h1 className="text-3xl font-serif text-[#4B1E1E]">My Account</h1>
              <p className="text-gray-600">Manage your profile, orders, and preferences</p>
            </div>
          </div>

          <Button
            onClick={isEditing ? handleSave : () => setIsEditing(true)}
            className="bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E]"
          >
            {isEditing ? (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </>
            ) : (
              <>
                <Edit2 className="h-4 w-4 mr-2" />
                Edit Profile
              </>
            )}
          </Button>
        </motion.div>

        {/* Enhanced Profile Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-[#4B1E1E] via-[#4B1E1E] to-[#d4af37]/30 text-white overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#d4af37]/20" />
            <CardContent className="p-8 relative z-10">
              <div className="flex items-center gap-6 mb-6">
                <div className="relative">
                  <Avatar className="w-28 h-28 border-4 border-white/20">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="bg-[#d4af37] text-[#4B1E1E] text-2xl">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button
                      size="icon"
                      className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E]"
                    >
                      <Camera className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-3xl font-serif">{user.name}</h2>
                    <Badge className={`bg-gradient-to-r ${
                      membershipTier === 'Platinum' ? 'from-gray-300 to-gray-400' :
                      membershipTier === 'Gold' ? 'from-yellow-300 to-yellow-500' :
                      membershipTier === 'Silver' ? 'from-gray-200 to-gray-300' :
                      'from-orange-300 to-orange-400'
                    } text-[#4B1E1E] font-semibold`}>
                      <Award className="h-3 w-3 mr-1" />
                      {membershipTier} Member
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-6 text-white/80 mb-4">
                    <div className="flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      <span className="text-sm">{user.email}</span>
                    </div>
                    {user.phone && (
                      <div className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        <span className="text-sm">{user.phone}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Gift className="h-4 w-4" />
                      <span className="text-sm">{loyaltyPoints} Points</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {[
                  { label: 'Total Orders', value: allOrders.length, icon: Package, color: 'from-blue-400 to-blue-600' },
                  { label: 'Delivered', value: successfulOrders, icon: CheckCircle, color: 'from-green-400 to-green-600' },
                  { label: 'Wishlist Items', value: wishlistItems.length, icon: Heart, color: 'from-red-400 to-red-600' },
                  { label: 'Total Spent', value: `₹${(totalSpent / 1000).toFixed(0)}K`, icon: Wallet, color: 'from-yellow-400 to-yellow-600' },
                  { label: 'Loyalty Points', value: loyaltyPoints, icon: Star, color: 'from-purple-400 to-purple-600' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${stat.color} rounded-full mb-2`}>
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-2xl font-bold text-[#d4af37]">{stat.value}</p>
                    <p className="text-xs text-white/70">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-white shadow-lg">
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="payments" className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Payments
            </TabsTrigger>
            <TabsTrigger value="wishlist" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Wishlist
            </TabsTrigger>
            <TabsTrigger value="personal" className="flex items-center gap-2">
              <Edit2 className="h-4 w-4" />
              Personal
            </TabsTrigger>
            <TabsTrigger value="ai-profile" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              AI Profile
            </TabsTrigger>
            <TabsTrigger value="measurements" className="flex items-center gap-2">
              <Ruler className="h-4 w-4" />
              Measurements
            </TabsTrigger>
          </TabsList>

          {/* Enhanced Orders Tab */}
          <TabsContent value="orders">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Order Filters */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-[#d4af37]" />
                      <span className="font-medium">Filter Orders:</span>
                      <div className="flex gap-2">
                        {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((status) => (
                          <Button
                            key={status}
                            size="sm"
                            variant={activeOrderFilter === status ? "default" : "outline"}
                            onClick={() => setActiveOrderFilter(status)}
                            className={activeOrderFilter === status ? "bg-[#d4af37] text-[#4B1E1E]" : ""}
                          >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </Button>
                        ))}
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export Orders
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Orders List */}
              <div className="space-y-4">
                <AnimatePresence>
                  {filteredOrders.map((order, index) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-semibold text-[#4B1E1E]">Order #{order.id}</h3>
                                <Badge className={`${getStatusColor(order.status)} border`}>
                                  {getStatusIcon(order.status)}
                                  <span className="ml-1 capitalize">{order.status.replace('-', ' ')}</span>
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">
                                Placed on {new Date(order.date).toLocaleDateString()} • {order.items.length} items
                              </p>
                              {order.trackingNumber && (
                                <p className="text-sm text-gray-600">
                                  Tracking: <span className="font-mono">{order.trackingNumber}</span>
                                </p>
                              )}
                            </div>
                            <p className="text-xl font-semibold text-[#d4af37]">₹{order.total.toLocaleString()}</p>
                          </div>

                          {/* Order Items */}
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
                            {order.items.map((item) => (
                              <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <ImageWithFallback
                                  src={item.image}
                                  alt={item.name}
                                  className="w-12 h-12 object-cover rounded"
                                />
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-sm text-[#4B1E1E] truncate">{item.name}</p>
                                  <p className="text-xs text-gray-600">
                                    Qty: {item.quantity} • ₹{item.price.toLocaleString()}
                                  </p>
                                  {item.size && <p className="text-xs text-gray-500">Size: {item.size}</p>}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Order Actions */}
                          <div className="flex items-center justify-between">
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                              {order.trackingNumber && (
                                <Button variant="outline" size="sm">
                                  <Truck className="h-4 w-4 mr-1" />
                                  Track Order
                                </Button>
                              )}
                              {order.status === 'delivered' && (
                                <Button variant="outline" size="sm">
                                  <Star className="h-4 w-4 mr-1" />
                                  Rate & Review
                                </Button>
                              )}
                            </div>
                            {order.estimatedDelivery && (
                              <p className="text-sm text-gray-600">
                                {order.status === 'delivered' 
                                  ? `Delivered on ${new Date(order.actualDelivery!).toLocaleDateString()}`
                                  : `Expected by ${new Date(order.estimatedDelivery).toLocaleDateString()}`
                                }
                              </p>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </TabsContent>

          {/* Enhanced Payments Tab */}
          <TabsContent value="payments">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Payment Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Total Transactions', value: allPayments.length, icon: History, color: 'from-blue-500 to-blue-600' },
                  { label: 'Total Amount', value: `₹${totalSpent.toLocaleString()}`, icon: Wallet, color: 'from-green-500 to-green-600' },
                  { label: 'Success Rate', value: `${Math.round((allPayments.filter(p => p.status === 'success').length / allPayments.length) * 100)}%`, icon: BarChart3, color: 'from-purple-500 to-purple-600' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="border-0 shadow-lg">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-full bg-gradient-to-r ${stat.color}`}>
                            <stat.icon className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">{stat.label}</p>
                            <p className="text-2xl font-bold text-[#4B1E1E]">{stat.value}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Payment History */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-[#d4af37]" />
                    Payment History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {allPayments.map((payment, index) => (
                      <motion.div
                        key={payment.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-[#d4af37]/10 rounded-full">
                            <CreditCard className="h-5 w-5 text-[#d4af37]" />
                          </div>
                          <div>
                            <p className="font-medium text-[#4B1E1E]">
                              {payment.method} {payment.cardLast4 && `ending in ${payment.cardLast4}`}
                            </p>
                            <p className="text-sm text-gray-600">
                              Order #{payment.orderId} • {new Date(payment.date).toLocaleDateString()}
                            </p>
                            <p className="text-xs text-gray-500 font-mono">
                              Transaction ID: {payment.transactionId}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-[#4B1E1E]">₹{payment.amount.toLocaleString()}</p>
                          <Badge className={getPaymentStatusColor(payment.status)}>
                            {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Enhanced Wishlist Tab */}
          <TabsContent value="wishlist">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Heart className="h-5 w-5 text-[#d4af37]" />
                      My Wishlist ({wishlistItems.length} items)
                    </div>
                    <Button variant="outline" size="sm">
                      Clear All
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {wishlistItems.length === 0 ? (
                    <div className="text-center py-12">
                      <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-600 mb-2">Your wishlist is empty</h3>
                      <p className="text-gray-500">Start adding items you love to see them here!</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {wishlistItems.map((item, index) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.02 }}
                        >
                          <Card className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                            <CardContent className="p-0">
                              <div className="relative">
                                <ImageWithFallback
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-48 object-cover rounded-t-lg"
                                />
                                <Button
                                  size="icon"
                                  className="absolute top-2 right-2 bg-white/90 hover:bg-white text-red-500 shadow-md"
                                >
                                  <Heart className="h-4 w-4 fill-red-500" />
                                </Button>
                                {item.has360View && (
                                  <Badge className="absolute top-2 left-2 bg-[#d4af37] text-[#4B1E1E]">
                                    <Eye className="h-3 w-3 mr-1" />
                                    360°
                                  </Badge>
                                )}
                              </div>
                              
                              <div className="p-4">
                                <h3 className="font-medium text-[#4B1E1E] line-clamp-2 mb-2">
                                  {item.name}
                                </h3>
                                <div className="flex items-center gap-2 mb-3">
                                  <p className="text-lg font-semibold text-[#d4af37]">
                                    ₹{item.price.toLocaleString()}
                                  </p>
                                  {item.originalPrice && (
                                    <p className="text-sm text-gray-500 line-through">
                                      ₹{item.originalPrice.toLocaleString()}
                                    </p>
                                  )}
                                </div>
                                
                                <div className="flex gap-2">
                                  <Button
                                    size="sm"
                                    className="flex-1 bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E]"
                                  >
                                    <ShoppingBag className="h-4 w-4 mr-2" />
                                    Add to Cart
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="px-3"
                                  >
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Keep existing Personal, AI Profile, and Measurements tabs from the original component */}
          <TabsContent value="personal">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid md:grid-cols-2 gap-6"
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={editedUser.name}
                      onChange={(e) => setEditedUser(prev => ({ ...prev, name: e.target.value }))}
                      disabled={!isEditing}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={editedUser.email}
                      onChange={(e) => setEditedUser(prev => ({ ...prev, email: e.target.value }))}
                      disabled={!isEditing}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={editedUser.phone || ''}
                      onChange={(e) => setEditedUser(prev => ({ ...prev, phone: e.target.value }))}
                      disabled={!isEditing}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Address</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="street">Street Address</Label>
                    <Textarea
                      id="street"
                      value={editedUser.address?.street || ''}
                      onChange={(e) => setEditedUser(prev => ({
                        ...prev,
                        address: { ...prev.address, street: e.target.value } as any
                      }))}
                      disabled={!isEditing}
                      rows={2}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={editedUser.address?.city || ''}
                        onChange={(e) => setEditedUser(prev => ({
                          ...prev,
                          address: { ...prev.address, city: e.target.value } as any
                        }))}
                        disabled={!isEditing}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="pincode">Pincode</Label>
                      <Input
                        id="pincode"
                        value={editedUser.address?.pincode || ''}
                        onChange={(e) => setEditedUser(prev => ({
                          ...prev,
                          address: { ...prev.address, pincode: e.target.value } as any
                        }))}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* AI Profile Tab */}
          <TabsContent value="ai-profile">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-[#d4af37]" />
                    AI Style Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {aiInsights.map((insight, index) => (
                      <motion.div
                        key={insight.title}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg"
                      >
                        <insight.icon className={`h-5 w-5 ${insight.color} flex-shrink-0 mt-0.5`} />
                        <div>
                          <h4 className="font-medium text-[#4B1E1E] mb-1">{insight.title}</h4>
                          <p className="text-sm text-gray-600">{insight.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Style Evolution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {user.styleProfile?.style_insights?.map((insight, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-[#d4af37] rounded-full mt-2 flex-shrink-0" />
                        <p className="text-sm text-gray-700">{insight}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Measurements Tab */}
          <TabsContent value="measurements">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Ruler className="h-5 w-5 text-[#d4af37]" />
                    Body Measurements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="height">Height (cm)</Label>
                        <Input
                          id="height"
                          type="number"
                          value={editedUser.measurements?.height || ''}
                          onChange={(e) => setEditedUser(prev => ({
                            ...prev,
                            measurements: { ...prev.measurements, height: Number(e.target.value) } as any
                          }))}
                          disabled={!isEditing}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="weight">Weight (kg)</Label>
                        <Input
                          id="weight"
                          type="number"
                          value={editedUser.measurements?.weight || ''}
                          onChange={(e) => setEditedUser(prev => ({
                            ...prev,
                            measurements: { ...prev.measurements, weight: Number(e.target.value) } as any
                          }))}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="bust">Bust (inches)</Label>
                        <Input
                          id="bust"
                          type="number"
                          value={editedUser.measurements?.bust || ''}
                          onChange={(e) => setEditedUser(prev => ({
                            ...prev,
                            measurements: { ...prev.measurements, bust: Number(e.target.value) } as any
                          }))}
                          disabled={!isEditing}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="waist">Waist (inches)</Label>
                        <Input
                          id="waist"
                          type="number"
                          value={editedUser.measurements?.waist || ''}
                          onChange={(e) => setEditedUser(prev => ({
                            ...prev,
                            measurements: { ...prev.measurements, waist: Number(e.target.value) } as any
                          }))}
                          disabled={!isEditing}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="hip">Hip (inches)</Label>
                        <Input
                          id="hip"
                          type="number"
                          value={editedUser.measurements?.hip || ''}
                          onChange={(e) => setEditedUser(prev => ({
                            ...prev,
                            measurements: { ...prev.measurements, hip: Number(e.target.value) } as any
                          }))}
                          disabled={!isEditing}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#d4af37]/10 p-4 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Sparkles className="h-5 w-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-[#4B1E1E] mb-1">AI Size Recommendation</h4>
                        <p className="text-sm text-gray-600">
                          Based on your measurements, we recommend size <strong>M</strong> for most products. 
                          Our AI will provide personalized size suggestions for each item.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}