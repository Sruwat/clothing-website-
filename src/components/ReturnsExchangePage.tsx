import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, RefreshCw, Clock, Shield, CheckCircle, AlertCircle, Package, Truck } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface ReturnsExchangePageProps {
  onBack: () => void;
}

export function ReturnsExchangePage({ onBack }: ReturnsExchangePageProps) {
  const [returnForm, setReturnForm] = useState({
    orderId: '',
    reason: '',
    description: '',
    refundMethod: ''
  });

  const returnReasons = [
    'Size doesn\'t fit',
    'Quality issues',
    'Damaged during shipping',
    'Wrong item delivered',
    'Changed mind',
    'Defective product'
  ];

  const returnSteps = [
    {
      step: 1,
      title: 'Initiate Return',
      description: 'Submit return request online or call customer service',
      icon: Package
    },
    {
      step: 2,
      title: 'Pack Items',
      description: 'Pack items in original packaging with tags attached',
      icon: Package
    },
    {
      step: 3,
      title: 'Schedule Pickup',
      description: 'Our delivery partner will pick up from your location',
      icon: Truck
    },
    {
      step: 4,
      title: 'Quality Check',
      description: 'Items are inspected and verified at our facility',
      icon: CheckCircle
    },
    {
      step: 5,
      title: 'Refund Processed',
      description: 'Refund is processed within 5-7 business days',
      icon: RefreshCw
    }
  ];

  const handleSubmitReturn = () => {
    // Handle return submission
    alert('Return request submitted successfully!');
    setReturnForm({
      orderId: '',
      reason: '',
      description: '',
      refundMethod: ''
    });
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
            <h1 className="text-3xl font-bold text-[#8B4513] mb-2">Returns & Exchange</h1>
            <p className="text-gray-600">Easy returns and exchanges within 30 days</p>
          </div>
        </motion.div>

        <Tabs defaultValue="policy" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white border border-gray-200">
            <TabsTrigger value="policy" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
              Return Policy
            </TabsTrigger>
            <TabsTrigger value="process" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
              Return Process
            </TabsTrigger>
            <TabsTrigger value="request" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
              Return Request
            </TabsTrigger>
          </TabsList>

          {/* Return Policy Tab */}
          <TabsContent value="policy" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-[#8B4513]">
                    <Shield className="w-5 h-5 mr-2" />
                    Our Return Policy
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                        <Clock className="w-8 h-8 text-green-600" />
                      </div>
                      <h4 className="font-semibold mb-2">30 Days Return</h4>
                      <p className="text-sm text-gray-600">
                        Return items within 30 days of delivery
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                        <RefreshCw className="w-8 h-8 text-blue-600" />
                      </div>
                      <h4 className="font-semibold mb-2">Free Returns</h4>
                      <p className="text-sm text-gray-600">
                        No shipping charges for returns and exchanges
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-purple-600" />
                      </div>
                      <h4 className="font-semibold mb-2">Quick Refunds</h4>
                      <p className="text-sm text-gray-600">
                        Refunds processed within 5-7 business days
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-[#8B4513] mb-3">What Can Be Returned:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Items with original tags and packaging</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Unworn and unwashed clothing</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Jewelry in original condition</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Accessories and bags</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Footwear in original box</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Items within 30 days of delivery</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Gift items with receipt</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Damaged or defective items</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-[#8B4513] mb-3">What Cannot Be Returned:</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <AlertCircle className="w-4 h-4 text-red-600" />
                            <span className="text-sm">Intimates and lingerie</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <AlertCircle className="w-4 h-4 text-red-600" />
                            <span className="text-sm">Custom or personalized items</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <AlertCircle className="w-4 h-4 text-red-600" />
                            <span className="text-sm">Items without tags or packaging</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <AlertCircle className="w-4 h-4 text-red-600" />
                            <span className="text-sm">Items damaged by misuse</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <AlertCircle className="w-4 h-4 text-red-600" />
                            <span className="text-sm">Sale items (unless defective)</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <AlertCircle className="w-4 h-4 text-red-600" />
                            <span className="text-sm">Items returned after 30 days</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#8B4513]">Exchange Policy</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-gray-600">
                      We offer easy exchanges for size and color variations. Exchange is subject to availability of the desired variant.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-2">Size Exchange:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Free size exchange within 30 days</li>
                          <li>• Original tags must be attached</li>
                          <li>• Item should be unworn</li>
                          <li>• Subject to stock availability</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Color Exchange:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          <li>• Exchange for different color variant</li>
                          <li>• Same product, different color only</li>
                          <li>• Price difference may apply</li>
                          <li>• Based on availability</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Return Process Tab */}
          <TabsContent value="process" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#8B4513]">Return Process</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {returnSteps.map((step, index) => (
                      <motion.div
                        key={step.step}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + index * 0.1 }}
                        className="flex items-start space-x-4"
                      >
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-[#8B4513] rounded-full flex items-center justify-center text-white font-bold">
                            {step.step}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#8B4513] mb-1">{step.title}</h4>
                          <p className="text-gray-600">{step.description}</p>
                        </div>
                        <div className="flex-shrink-0">
                          <step.icon className="w-6 h-6 text-[#8B4513]" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-gradient-to-r from-[#8B4513]/5 to-[#D2691E]/5 border-[#8B4513]/20">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-[#8B4513] mb-4">Important Return Guidelines:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium mb-2">Before Returning:</h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Ensure items are in original condition</li>
                        <li>• Keep all tags and packaging intact</li>
                        <li>• Take photos if item is damaged</li>
                        <li>• Check return policy for your item</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2">Packaging Tips:</h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Use original packaging when possible</li>
                        <li>• Include all accessories and freebies</li>
                        <li>• Pack items securely to avoid damage</li>
                        <li>• Include return form inside package</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Return Request Tab */}
          <TabsContent value="request" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#8B4513]">Submit Return Request</CardTitle>
                  <p className="text-gray-600">Fill out the form below to initiate your return</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="orderId">Order ID *</Label>
                      <Input
                        id="orderId"
                        value={returnForm.orderId}
                        onChange={(e) => setReturnForm(prev => ({ ...prev, orderId: e.target.value }))}
                        placeholder="Enter your order ID"
                      />
                    </div>
                    <div>
                      <Label htmlFor="reason">Return Reason *</Label>
                      <Select value={returnForm.reason} onValueChange={(value) => setReturnForm(prev => ({ ...prev, reason: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select reason" />
                        </SelectTrigger>
                        <SelectContent>
                          {returnReasons.map(reason => (
                            <SelectItem key={reason} value={reason}>{reason}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={returnForm.description}
                      onChange={(e) => setReturnForm(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Please provide additional details about your return request"
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label htmlFor="refundMethod">Preferred Refund Method *</Label>
                    <Select value={returnForm.refundMethod} onValueChange={(value) => setReturnForm(prev => ({ ...prev, refundMethod: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select refund method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="original">Refund to original payment method</SelectItem>
                        <SelectItem value="wallet">Store credit/wallet</SelectItem>
                        <SelectItem value="bank">Bank transfer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex justify-end space-x-4">
                    <Button variant="outline">Cancel</Button>
                    <Button 
                      onClick={handleSubmitReturn}
                      className="bg-[#8B4513] hover:bg-[#A0522D] text-white"
                    >
                      Submit Return Request
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardContent className="p-6 text-center">
                  <h4 className="font-semibold text-[#8B4513] mb-2">Need Help?</h4>
                  <p className="text-gray-600 mb-4">
                    Contact our customer service team for assistance with returns and exchanges.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                      Live Chat
                    </Button>
                    <Button variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                      Call Support
                    </Button>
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