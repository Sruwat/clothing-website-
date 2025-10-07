import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Search, Package, Truck, CheckCircle, Clock, MapPin, Phone, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

interface TrackOrderPageProps {
  onBack: () => void;
}

interface OrderStatus {
  status: string;
  description: string;
  timestamp: string;
  location?: string;
  completed: boolean;
}

interface TrackingInfo {
  orderId: string;
  trackingNumber: string;
  currentStatus: string;
  estimatedDelivery: string;
  statuses: OrderStatus[];
  shippingAddress: string;
  carrier: string;
}

export function TrackOrderPage({ onBack }: TrackOrderPageProps) {
  const [orderId, setOrderId] = useState('');
  const [trackingInfo, setTrackingInfo] = useState<TrackingInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock tracking data
  const mockTrackingData: TrackingInfo = {
    orderId: 'TC24001234',
    trackingNumber: 'TRK123456789',
    currentStatus: 'In Transit',
    estimatedDelivery: 'January 25, 2024',
    carrier: 'BlueDart Express',
    shippingAddress: '123 Main Street, Bangalore, Karnataka - 560001',
    statuses: [
      {
        status: 'Order Placed',
        description: 'Your order has been successfully placed and payment confirmed',
        timestamp: 'Jan 20, 2024, 10:30 AM',
        completed: true
      },
      {
        status: 'Order Confirmed',
        description: 'Order confirmed and being prepared for shipment',
        timestamp: 'Jan 20, 2024, 11:15 AM',
        completed: true
      },
      {
        status: 'Packed',
        description: 'Items have been packed and quality checked',
        timestamp: 'Jan 21, 2024, 2:45 PM',
        completed: true
      },
      {
        status: 'Shipped',
        description: 'Package has been dispatched from our warehouse',
        timestamp: 'Jan 22, 2024, 9:20 AM',
        location: 'Mumbai Warehouse',
        completed: true
      },
      {
        status: 'In Transit',
        description: 'Package is on the way to your delivery address',
        timestamp: 'Jan 23, 2024, 6:30 AM',
        location: 'Bangalore Transit Hub',
        completed: true
      },
      {
        status: 'Out for Delivery',
        description: 'Package is out for delivery and will be delivered today',
        timestamp: 'Expected: Jan 25, 2024',
        location: 'Bangalore Delivery Center',
        completed: false
      },
      {
        status: 'Delivered',
        description: 'Package delivered successfully',
        timestamp: 'Expected: Jan 25, 2024 by 6:00 PM',
        completed: false
      }
    ]
  };

  const handleTrackOrder = () => {
    if (!orderId.trim()) return;
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (orderId === 'TC24001234' || orderId === 'TRK123456789') {
        setTrackingInfo(mockTrackingData);
      } else {
        setTrackingInfo(null);
        alert('Order not found. Please check your order ID and try again.');
      }
      setIsLoading(false);
    }, 1000);
  };

  const getStatusIcon = (status: string, completed: boolean) => {
    if (completed) {
      return <CheckCircle className="w-6 h-6 text-green-600" />;
    }
    
    switch (status) {
      case 'In Transit':
      case 'Out for Delivery':
        return <Truck className="w-6 h-6 text-blue-600" />;
      case 'Delivered':
        return <Package className="w-6 h-6 text-gray-400" />;
      default:
        return <Clock className="w-6 h-6 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] to-[#FFFEF7] py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center mb-8"
        >
          <Button
            variant="ghost"
            onClick={onBack}
            className="mr-4 text-[#8B4513] hover:text-[#A0522D]"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-[#8B4513] mb-2">Track Your Order</h1>
            <p className="text-gray-600">Enter your order ID or tracking number to track your package</p>
          </div>
        </motion.div>

        {/* Track Order Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Enter Order ID or Tracking Number (e.g., TC24001234)"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    className="h-12"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    You can find your order ID in the confirmation email or SMS
                  </p>
                </div>
                <Button
                  onClick={handleTrackOrder}
                  disabled={isLoading}
                  className="h-12 px-8 bg-[#8B4513] hover:bg-[#A0522D] text-white"
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Search className="w-4 h-4 mr-2" />
                    </motion.div>
                  ) : (
                    <Search className="w-4 h-4 mr-2" />
                  )}
                  Track Order
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tracking Results */}
        {trackingInfo && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="text-[#8B4513]">Order Details</span>
                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    {trackingInfo.currentStatus}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Order Information</h4>
                    <p className="text-sm text-gray-600">Order ID: {trackingInfo.orderId}</p>
                    <p className="text-sm text-gray-600">Tracking: {trackingInfo.trackingNumber}</p>
                    <p className="text-sm text-gray-600">Carrier: {trackingInfo.carrier}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Delivery Information</h4>
                    <p className="text-sm text-gray-600">Expected: {trackingInfo.estimatedDelivery}</p>
                    <p className="text-sm text-gray-600">Address: {trackingInfo.shippingAddress}</p>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="text-center">
                      <Package className="w-12 h-12 mx-auto mb-2 text-[#8B4513]" />
                      <p className="font-semibold text-[#8B4513]">Package Status</p>
                      <p className="text-sm text-gray-600">{trackingInfo.currentStatus}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tracking Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[#8B4513]">Tracking Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {trackingInfo.statuses.map((status, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className={`flex items-start space-x-4 ${!status.completed ? 'opacity-60' : ''}`}
                    >
                      <div className="flex-shrink-0 relative">
                        {getStatusIcon(status.status, status.completed)}
                        {index < trackingInfo.statuses.length - 1 && (
                          <div 
                            className={`absolute top-8 left-3 w-0.5 h-8 ${
                              status.completed ? 'bg-green-600' : 'bg-gray-300'
                            }`} 
                          />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`font-semibold ${status.completed ? 'text-[#8B4513]' : 'text-gray-400'}`}>
                            {status.status}
                          </h4>
                          <span className={`text-sm ${status.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                            {status.timestamp}
                          </span>
                        </div>
                        <p className={`text-sm ${status.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                          {status.description}
                        </p>
                        {status.location && (
                          <div className="flex items-center mt-1">
                            <MapPin className="w-3 h-3 text-gray-400 mr-1" />
                            <span className="text-xs text-gray-500">{status.location}</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Delivery Instructions */}
            <Card className="bg-gradient-to-r from-[#8B4513]/5 to-[#D2691E]/5 border-[#8B4513]/20">
              <CardContent className="p-6">
                <h4 className="font-semibold text-[#8B4513] mb-4">Delivery Instructions</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-medium mb-2">What to expect:</h5>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Delivery executive will call before arrival</li>
                      <li>• Please keep a valid ID ready</li>
                      <li>• Check package condition before accepting</li>
                      <li>• Payment via cash/card (if COD)</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium mb-2">Having issues?</h5>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-[#8B4513]" />
                        <span className="text-sm">Call: 1800-123-4567</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-[#8B4513]" />
                        <span className="text-sm">Email: support@trendingcloset.com</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Sample Order IDs for Testing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Card>
            <CardContent className="p-6 text-center">
              <h4 className="font-semibold text-[#8B4513] mb-2">Demo Order Tracking</h4>
              <p className="text-gray-600 mb-4">
                Try tracking with sample order ID: <strong>TC24001234</strong>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="outline" 
                  onClick={() => setOrderId('TC24001234')}
                  className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white"
                >
                  Use Sample Order ID
                </Button>
                <Button variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}