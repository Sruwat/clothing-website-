import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Truck, Clock, MapPin, Shield, Package, Globe } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface ShippingInfoPageProps {
  onBack: () => void;
}

export function ShippingInfoPage({ onBack }: ShippingInfoPageProps) {
  const shippingOptions = [
    {
      name: 'Standard Delivery',
      time: '5-7 Business Days',
      cost: 'Free on orders above ₹999',
      description: 'Regular delivery to your doorstep',
      icon: Truck
    },
    {
      name: 'Express Delivery',
      time: '2-3 Business Days',
      cost: '₹149',
      description: 'Faster delivery for urgent orders',
      icon: Clock
    },
    {
      name: 'Same Day Delivery',
      time: 'Within 24 Hours',
      cost: '₹299',
      description: 'Available in select metros',
      icon: Package
    }
  ];

  const serviceableAreas = [
    'All major cities in India',
    'Delhi NCR', 'Mumbai', 'Bangalore', 'Chennai',
    'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad',
    'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur',
    'Indore', 'Thane', 'Bhopal', 'Visakhapatnam'
  ];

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
            <h1 className="text-3xl font-bold text-[#8B4513] mb-2">Shipping Information</h1>
            <p className="text-gray-600">Fast, reliable delivery across India</p>
          </div>
        </motion.div>

        {/* Shipping Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-[#8B4513] mb-6">Delivery Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {shippingOptions.map((option, index) => (
              <motion.div
                key={option.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center">
                      <option.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-[#8B4513]">{option.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center space-y-3">
                    <Badge variant="outline" className="text-lg px-3 py-1">
                      {option.time}
                    </Badge>
                    <p className="font-semibold text-[#A0522D]">{option.cost}</p>
                    <p className="text-gray-600 text-sm">{option.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Delivery Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-[#8B4513]">
                <Package className="w-5 h-5 mr-2" />
                How Delivery Works
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 bg-[#8B4513] rounded-full flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <h4 className="font-semibold mb-2">Order Placed</h4>
                  <p className="text-sm text-gray-600">Your order is confirmed and payment processed</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 bg-[#8B4513] rounded-full flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <h4 className="font-semibold mb-2">Order Packed</h4>
                  <p className="text-sm text-gray-600">Items are carefully packed and quality checked</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 bg-[#8B4513] rounded-full flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <h4 className="font-semibold mb-2">In Transit</h4>
                  <p className="text-sm text-gray-600">Package is shipped and on its way to you</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 bg-[#8B4513] rounded-full flex items-center justify-center text-white font-bold">
                    4
                  </div>
                  <h4 className="font-semibold mb-2">Delivered</h4>
                  <p className="text-sm text-gray-600">Package delivered to your doorstep</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Serviceable Areas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-[#8B4513]">
                <MapPin className="w-5 h-5 mr-2" />
                Delivery Locations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {serviceableAreas.map((area, index) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                  >
                    <Badge variant="outline" className="w-full justify-center py-2">
                      {area}
                    </Badge>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> We deliver to 25,000+ pin codes across India. 
                  Enter your pin code at checkout to check delivery availability in your area.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* International Shipping */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-[#8B4513]">
                <Globe className="w-5 h-5 mr-2" />
                International Shipping
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Available Countries:</h4>
                  <div className="space-y-2">
                    <Badge variant="outline" className="mr-2">USA</Badge>
                    <Badge variant="outline" className="mr-2">Canada</Badge>
                    <Badge variant="outline" className="mr-2">UK</Badge>
                    <Badge variant="outline" className="mr-2">Australia</Badge>
                    <Badge variant="outline" className="mr-2">UAE</Badge>
                    <Badge variant="outline" className="mr-2">Singapore</Badge>
                  </div>
                  <p className="text-sm text-gray-600 mt-3">
                    More countries coming soon!
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">International Rates:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Standard International: 7-14 business days - ₹1,999</li>
                    <li>• Express International: 3-7 business days - ₹2,999</li>
                    <li>• Free shipping on orders above ₹15,000</li>
                    <li>• Customs duties may apply at destination</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Special Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-[#8B4513]/5 to-[#D2691E]/5 border-[#8B4513]/20">
            <CardHeader>
              <CardTitle className="flex items-center text-[#8B4513]">
                <Shield className="w-5 h-5 mr-2" />
                Delivery Guarantees
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="w-8 h-8 text-green-600" />
                  </div>
                  <h4 className="font-semibold mb-2">Secure Packaging</h4>
                  <p className="text-sm text-gray-600">
                    Double-layered packaging to ensure your items arrive in perfect condition
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                    <Clock className="w-8 h-8 text-blue-600" />
                  </div>
                  <h4 className="font-semibold mb-2">On-Time Delivery</h4>
                  <p className="text-sm text-gray-600">
                    95% of orders delivered within promised timeframe
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                    <Truck className="w-8 h-8 text-purple-600" />
                  </div>
                  <h4 className="font-semibold mb-2">Real-Time Tracking</h4>
                  <p className="text-sm text-gray-600">
                    Track your order in real-time from dispatch to delivery
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact for Shipping Help */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-[#8B4513] mb-2">Questions About Shipping?</h3>
              <p className="text-gray-600 mb-4">
                Our customer service team is available 24/7 to help with shipping queries.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-[#8B4513] hover:bg-[#A0522D] text-white">
                  Track Your Order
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