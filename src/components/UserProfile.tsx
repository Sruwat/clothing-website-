import React, { useState } from 'react';
import { motion } from 'motion/react';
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
  Eye
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { User, sampleProducts } from '../utils/productData';
import { toast } from 'sonner';

interface UserProfileProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function UserProfile({ user, onBack, onUpdateUser }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const orders = [
    {
      id: 'order-1',
      date: '2024-01-15',
      status: 'delivered',
      total: 15999,
      items: 3,
      image: 'https://images.unsplash.com/photo-1697657898337-3a9a143f4135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzaWxrJTIwc2FyZWUlMjBlbGVnYW50JTIwZ29sZHxlbnwxfHx8fDE3NTg1NDIzMjl8MA&ixlib=rb-4.1.0&q=80&w=200'
    },
    {
      id: 'order-2', 
      date: '2024-01-20',
      status: 'shipped',
      total: 8999,
      items: 2,
      image: 'https://images.unsplash.com/photo-1724856604254-f7cf4e9c8f72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBsZWhlbmdhJTIwd2VkZGluZyUyMGRyZXNzfGVufDF8fHx8MTc1ODU0MjMzMnww&ixlib=rb-4.1.0&q=80&w=200'
    }
  ];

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
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'confirmed': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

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
              <h1 className="text-2xl font-serif text-[#4B1E1E]">My Profile</h1>
              <p className="text-gray-600">Manage your account and preferences</p>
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
        </div>

        {/* Profile Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-[#4B1E1E] to-[#d4af37]/20 text-white">
            <CardContent className="p-8">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <Avatar className="w-24 h-24 border-4 border-white/20">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="bg-[#d4af37] text-[#4B1E1E] text-xl">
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
                  <h2 className="text-2xl font-serif mb-2">{user.name}</h2>
                  <div className="flex items-center gap-4 text-white/80 mb-4">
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
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#d4af37]">{orders.length}</p>
                      <p className="text-xs text-white/70">Orders</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#d4af37]">{wishlistItems.length}</p>
                      <p className="text-xs text-white/70">Wishlist</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#d4af37]">₹{orders.reduce((sum, order) => sum + order.total, 0).toLocaleString()}</p>
                      <p className="text-xs text-white/70">Total Spent</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
            <TabsTrigger value="ai-profile">AI Profile</TabsTrigger>
            <TabsTrigger value="measurements">Measurements</TabsTrigger>
          </TabsList>

          {/* Personal Information */}
          <TabsContent value="personal">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid md:grid-cols-2 gap-6"
            >
              <Card>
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

              <Card>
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

          {/* Orders */}
          <TabsContent value="orders">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {orders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <ImageWithFallback
                          src={order.image}
                          alt="Order"
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-medium text-[#4B1E1E]">Order #{order.id.toUpperCase()}</p>
                              <p className="text-sm text-gray-600">
                                {new Date(order.date).toLocaleDateString()} • {order.items} items
                              </p>
                            </div>
                            
                            <Badge className={getStatusColor(order.status)}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </Badge>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <p className="font-medium">₹{order.total.toLocaleString()}</p>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                              {order.status === 'delivered' && (
                                <Button variant="outline" size="sm">
                                  <Star className="h-4 w-4 mr-1" />
                                  Rate & Review
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          {/* Wishlist */}
          <TabsContent value="wishlist">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {wishlistItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="group hover:shadow-lg transition-shadow">
                    <CardContent className="p-0">
                      <div className="relative">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-48 object-cover rounded-t-lg"
                        />
                        <Button
                          size="icon"
                          className="absolute top-2 right-2 bg-white/90 hover:bg-white text-red-500"
                        >
                          <Heart className="h-4 w-4 fill-red-500" />
                        </Button>
                      </div>
                      
                      <div className="p-4">
                        <h3 className="font-medium text-[#4B1E1E] line-clamp-2 mb-2">
                          {item.name}
                        </h3>
                        <p className="text-lg font-semibold text-[#d4af37]">
                          ₹{item.price.toLocaleString()}
                        </p>
                        
                        <Button
                          size="sm"
                          className="w-full mt-3 bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E]"
                        >
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          Add to Cart
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          {/* AI Profile */}
          <TabsContent value="ai-profile">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <Card>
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

              <Card>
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

          {/* Measurements */}
          <TabsContent value="measurements">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card>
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