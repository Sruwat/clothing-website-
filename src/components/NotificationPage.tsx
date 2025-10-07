import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Bell, 
  Check, 
  Package, 
  Star, 
  Gift, 
  ShoppingBag, 
  Heart, 
  TrendingUp,
  Crown,
  Filter,
  MoreVertical,
  Trash2,
  Eye,
  CheckCheck
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface NotificationPageProps {
  onBack: () => void;
}

interface Notification {
  id: string;
  type: 'order' | 'promotion' | 'wishlist' | 'general';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  icon: React.ReactNode;
  actionText?: string;
  actionLink?: string;
  priority: 'high' | 'medium' | 'low';
}

export function NotificationPage({ onBack }: NotificationPageProps) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'order',
      title: 'Order Shipped',
      message: 'Your Banarasi Silk Saree has been shipped and is on its way!',
      timestamp: '2 hours ago',
      isRead: false,
      icon: <Package className="w-5 h-5 text-blue-600" />,
      actionText: 'Track Order',
      actionLink: 'track-order',
      priority: 'high'
    },
    {
      id: '2',
      type: 'promotion',
      title: 'Festive Sale - 50% Off',
      message: 'Diwali Special: Get flat 50% off on all ethnic wear collections!',
      timestamp: '4 hours ago',
      isRead: false,
      icon: <Gift className="w-5 h-5 text-orange-600" />,
      actionText: 'Shop Now',
      actionLink: 'products',
      priority: 'medium'
    },
    {
      id: '3',
      type: 'wishlist',
      title: 'Back in Stock',
      message: 'Royal Blue Lehenga from your wishlist is now available!',
      timestamp: '1 day ago',
      isRead: true,
      icon: <Heart className="w-5 h-5 text-red-600" />,
      actionText: 'View Item',
      actionLink: 'wishlist',
      priority: 'medium'
    },
    {
      id: '4',
      type: 'general',
      title: 'VIP Member Benefits',
      message: 'You\'ve unlocked premium benefits! Enjoy free shipping and early access to sales.',
      timestamp: '2 days ago',
      isRead: true,
      icon: <Crown className="w-5 h-5 text-yellow-600" />,
      actionText: 'Learn More',
      actionLink: 'profile',
      priority: 'low'
    },
    {
      id: '5',
      type: 'order',
      title: 'Order Delivered',
      message: 'Your Chanderi Kurta Set has been delivered successfully.',
      timestamp: '3 days ago',
      isRead: true,
      icon: <CheckCheck className="w-5 h-5 text-green-600" />,
      actionText: 'Rate Product',
      actionLink: 'profile',
      priority: 'low'
    },
    {
      id: '6',
      type: 'promotion',
      title: 'New Collection Alert',
      message: 'Discover our latest Royal Heritage collection featuring exclusive designs.',
      timestamp: '1 week ago',
      isRead: false,
      icon: <TrendingUp className="w-5 h-5 text-purple-600" />,
      actionText: 'Explore',
      actionLink: 'products',
      priority: 'medium'
    }
  ]);

  const [activeTab, setActiveTab] = useState('all');
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);

  const getFilteredNotifications = () => {
    if (activeTab === 'all') return notifications;
    if (activeTab === 'unread') return notifications.filter(n => !n.isRead);
    return notifications.filter(n => n.type === activeTab);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, isRead: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const toggleSelection = (id: string) => {
    setSelectedNotifications(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const deleteSelected = () => {
    setNotifications(prev => 
      prev.filter(n => !selectedNotifications.includes(n.id))
    );
    setSelectedNotifications([]);
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const filteredNotifications = getFilteredNotifications();

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-orange-500';
      case 'low': return 'border-l-green-500';
      default: return 'border-l-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] to-[#FFFEF7]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-[#8B4513]/10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-[#8B4513]/10 hover:bg-[#8B4513]/20 flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#8B4513]" />
            </motion.button>
            
            <div>
              <h1 className="text-2xl font-bold text-[#8B4513]">Notifications</h1>
              <p className="text-sm text-gray-600">
                {unreadCount} unread notifications
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {selectedNotifications.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={deleteSelected}
                className="text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete ({selectedNotifications.length})
              </Button>
            )}
            
            <Button
              variant="outline"
              size="sm"
              onClick={markAllAsRead}
              className="text-[#8B4513] border-[#8B4513] hover:bg-[#8B4513]/10"
            >
              <CheckCheck className="w-4 h-4 mr-1" />
              Mark All Read
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid grid-cols-6 w-full bg-white/50 backdrop-blur-sm">
            <TabsTrigger value="all" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              All
            </TabsTrigger>
            <TabsTrigger value="unread" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Unread
              {unreadCount > 0 && (
                <Badge variant="secondary" className="ml-1 bg-[#8B4513] text-white">
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="order" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="promotion" className="flex items-center gap-2">
              <Gift className="w-4 h-4" />
              Offers
            </TabsTrigger>
            <TabsTrigger value="wishlist" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Wishlist
            </TabsTrigger>
            <TabsTrigger value="general" className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              General
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {filteredNotifications.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-600 mb-2">
                      No notifications found
                    </h3>
                    <p className="text-gray-500">
                      Check back later for updates and offers!
                    </p>
                  </motion.div>
                ) : (
                  filteredNotifications.map((notification, index) => (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card 
                        className={`transition-all duration-300 hover:shadow-lg cursor-pointer border-l-4 ${getPriorityColor(notification.priority)} ${
                          !notification.isRead ? 'bg-blue-50/50 border-blue-200' : 'bg-white hover:bg-gray-50'
                        }`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            {/* Selection Checkbox */}
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSelection(notification.id);
                              }}
                              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                                selectedNotifications.includes(notification.id)
                                  ? 'bg-[#8B4513] border-[#8B4513] text-white'
                                  : 'border-gray-300 hover:border-[#8B4513]'
                              }`}
                            >
                              {selectedNotifications.includes(notification.id) && (
                                <Check className="w-3 h-3" />
                              )}
                            </motion.button>

                            {/* Icon */}
                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                              {notification.icon}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1">
                                  <h3 className={`font-semibold ${!notification.isRead ? 'text-[#8B4513]' : 'text-gray-900'}`}>
                                    {notification.title}
                                  </h3>
                                  <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                                    {notification.message}
                                  </p>
                                  <p className="text-xs text-gray-500 mt-2">
                                    {notification.timestamp}
                                  </p>
                                </div>

                                {/* Actions */}
                                <div className="flex items-center gap-2">
                                  {!notification.isRead && (
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                  )}
                                  
                                  <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      deleteNotification(notification.id);
                                    }}
                                    className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </motion.button>
                                </div>
                              </div>

                              {/* Action Button */}
                              {notification.actionText && (
                                <motion.div
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.98 }}
                                  className="mt-3"
                                >
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="text-[#8B4513] border-[#8B4513] hover:bg-[#8B4513] hover:text-white"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      // Handle navigation to action link
                                    }}
                                  >
                                    {notification.actionText}
                                  </Button>
                                </motion.div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}