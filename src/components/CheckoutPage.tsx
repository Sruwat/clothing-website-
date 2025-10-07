import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, MapPin, CreditCard, Truck, Check, Shield, Gift, Edit2, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { CartItem, User } from '../utils/productData';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onBack: () => void;
  user: User | null;
  onOrderComplete: () => void;
}

type CheckoutStep = 'address' | 'payment' | 'review' | 'success';

interface Address {
  id: string;
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  type: 'home' | 'office' | 'other';
  isDefault: boolean;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'upi' | 'netbanking' | 'cod' | 'wallet';
  name: string;
  details?: string;
  icon?: string;
}

export function CheckoutPage({ cartItems, onBack, user, onOrderComplete }: CheckoutPageProps) {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('address');
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [selectedPaymentId, setSelectedPaymentId] = useState<string>('');
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState<Omit<Address, 'id'>>({
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    type: 'home',
    isDefault: false
  });

  // Sample addresses
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      name: 'Priya Sharma',
      phone: '+91 98765 43210',
      addressLine1: '123, Green Villa Apartments',
      addressLine2: 'Sector 15, Near Metro Station',
      city: 'Gurgaon',
      state: 'Haryana',
      pincode: '122001',
      type: 'home',
      isDefault: true
    },
    {
      id: '2',
      name: 'Priya Sharma',
      phone: '+91 98765 43210',
      addressLine1: 'TechCorp Solutions, 5th Floor',
      addressLine2: 'Cyber City, DLF Phase 2',
      city: 'Gurgaon',
      state: 'Haryana',
      pincode: '122002',
      type: 'office',
      isDefault: false
    }
  ]);

  const paymentMethods: PaymentMethod[] = [
    { id: 'upi', type: 'upi', name: 'UPI (PhonePe, Google Pay, Paytm)', icon: '📱' },
    { id: 'card', type: 'card', name: 'Credit/Debit Card', icon: '💳' },
    { id: 'netbanking', type: 'netbanking', name: 'Net Banking', icon: '🏦' },
    { id: 'wallet', type: 'wallet', name: 'Wallet (Paytm, Amazon Pay)', icon: '👛' },
    { id: 'cod', type: 'cod', name: 'Cash on Delivery', icon: '💵' }
  ];

  const steps = [
    { id: 'address', title: 'Address', completed: currentStep !== 'address' },
    { id: 'payment', title: 'Payment', completed: false },
    { id: 'review', title: 'Review', completed: false }
  ];

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = subtotal > 1500 ? 0 : 99;
  const discount = Math.round(subtotal * 0.1); // 10% discount
  const total = subtotal + delivery - discount;

  const handleAddressSubmit = () => {
    if (isAddingAddress) {
      const address: Address = {
        ...newAddress,
        id: Date.now().toString(),
      };
      setAddresses(prev => [...prev, address]);
      setSelectedAddressId(address.id);
      setIsAddingAddress(false);
      setNewAddress({
        name: '',
        phone: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        pincode: '',
        type: 'home',
        isDefault: false
      });
      toast.success('Address added successfully!');
    }
    
    if (selectedAddressId) {
      setCurrentStep('payment');
    } else {
      toast.error('Please select a delivery address');
    }
  };

  const handlePaymentSubmit = () => {
    if (selectedPaymentId) {
      setCurrentStep('review');
    } else {
      toast.error('Please select a payment method');
    }
  };

  const handlePlaceOrder = () => {
    // Simulate order processing
    setCurrentStep('success');
    setTimeout(() => {
      onOrderComplete();
    }, 3000);
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div className={`
            w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
            ${step.completed 
              ? 'bg-green-500 text-white' 
              : currentStep === step.id 
                ? 'bg-[#d4af37] text-white' 
                : 'bg-gray-200 text-gray-500'
            }
          `}>
            {step.completed ? <Check className="h-4 w-4" /> : index + 1}
          </div>
          <span className={`ml-2 text-sm font-medium ${
            currentStep === step.id ? 'text-[#d4af37]' : 'text-gray-500'
          }`}>
            {step.title}
          </span>
          {index < steps.length - 1 && (
            <div className={`w-16 h-0.5 mx-4 ${
              step.completed ? 'bg-green-500' : 'bg-gray-200'
            }`} />
          )}
        </div>
      ))}
    </div>
  );

  const renderAddressStep = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Select Delivery Address</h2>
        <Button
          variant="outline"
          onClick={() => setIsAddingAddress(true)}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Add New Address
        </Button>
      </div>

      {isAddingAddress && (
        <Card className="border-[#d4af37]">
          <CardHeader>
            <CardTitle>Add New Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Full Name</Label>
                <Input
                  value={newAddress.name}
                  onChange={(e) => setNewAddress(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <Label>Phone Number</Label>
                <Input
                  value={newAddress.phone}
                  onChange={(e) => setNewAddress(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="Enter phone number"
                />
              </div>
            </div>
            <div>
              <Label>Address Line 1</Label>
              <Input
                value={newAddress.addressLine1}
                onChange={(e) => setNewAddress(prev => ({ ...prev, addressLine1: e.target.value }))}
                placeholder="House no, Building name"
              />
            </div>
            <div>
              <Label>Address Line 2 (Optional)</Label>
              <Input
                value={newAddress.addressLine2}
                onChange={(e) => setNewAddress(prev => ({ ...prev, addressLine2: e.target.value }))}
                placeholder="Area, Landmark"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>City</Label>
                <Input
                  value={newAddress.city}
                  onChange={(e) => setNewAddress(prev => ({ ...prev, city: e.target.value }))}
                  placeholder="City"
                />
              </div>
              <div>
                <Label>State</Label>
                <Input
                  value={newAddress.state}
                  onChange={(e) => setNewAddress(prev => ({ ...prev, state: e.target.value }))}
                  placeholder="State"
                />
              </div>
              <div>
                <Label>Pincode</Label>
                <Input
                  value={newAddress.pincode}
                  onChange={(e) => setNewAddress(prev => ({ ...prev, pincode: e.target.value }))}
                  placeholder="Pincode"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setIsAddingAddress(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleAddressSubmit}
                disabled={!newAddress.name || !newAddress.phone || !newAddress.addressLine1}
              >
                Save Address
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        <RadioGroup value={selectedAddressId} onValueChange={setSelectedAddressId}>
          {addresses.map((address) => (
            <div key={address.id} className="flex items-start space-x-3">
              <RadioGroupItem value={address.id} id={address.id} className="mt-1" />
              <Label htmlFor={address.id} className="flex-1 cursor-pointer">
                <Card className={`p-4 ${selectedAddressId === address.id ? 'border-[#d4af37] bg-[#d4af37]/5' : ''}`}>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{address.name}</span>
                        <Badge variant={address.type === 'home' ? 'default' : 'secondary'}>
                          {address.type}
                        </Badge>
                        {address.isDefault && (
                          <Badge variant="outline">Default</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{address.phone}</p>
                      <p className="text-sm">
                        {address.addressLine1}
                        {address.addressLine2 && `, ${address.addressLine2}`}
                      </p>
                      <p className="text-sm">
                        {address.city}, {address.state} - {address.pincode}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <Button
        onClick={handleAddressSubmit}
        className="w-full"
        disabled={!selectedAddressId}
      >
        Continue to Payment
      </Button>
    </div>
  );

  const renderPaymentStep = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Select Payment Method</h2>

      <RadioGroup value={selectedPaymentId} onValueChange={setSelectedPaymentId}>
        {paymentMethods.map((method) => (
          <div key={method.id} className="flex items-start space-x-3">
            <RadioGroupItem value={method.id} id={method.id} className="mt-1" />
            <Label htmlFor={method.id} className="flex-1 cursor-pointer">
              <Card className={`p-4 ${selectedPaymentId === method.id ? 'border-[#d4af37] bg-[#d4af37]/5' : ''}`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{method.icon}</span>
                  <div>
                    <p className="font-medium">{method.name}</p>
                    {method.details && (
                      <p className="text-sm text-gray-600">{method.details}</p>
                    )}
                  </div>
                </div>
              </Card>
            </Label>
          </div>
        ))}
      </RadioGroup>

      {selectedPaymentId === 'card' && (
        <Card className="p-4 border-[#d4af37]">
          <div className="space-y-4">
            <div>
              <Label>Card Number</Label>
              <Input placeholder="1234 5678 9012 3456" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2">
                <Label>Expiry Date</Label>
                <Input placeholder="MM/YY" />
              </div>
              <div>
                <Label>CVV</Label>
                <Input placeholder="123" />
              </div>
            </div>
            <div>
              <Label>Cardholder Name</Label>
              <Input placeholder="Name on card" />
            </div>
          </div>
        </Card>
      )}

      {selectedPaymentId === 'upi' && (
        <Card className="p-4 border-[#d4af37]">
          <div className="space-y-4">
            <div>
              <Label>UPI ID</Label>
              <Input placeholder="yourname@paytm" />
            </div>
          </div>
        </Card>
      )}

      <div className="flex gap-4">
        <Button
          variant="outline"
          onClick={() => setCurrentStep('address')}
          className="flex-1"
        >
          Back to Address
        </Button>
        <Button
          onClick={handlePaymentSubmit}
          className="flex-1"
          disabled={!selectedPaymentId}
        >
          Continue to Review
        </Button>
      </div>
    </div>
  );

  const renderReviewStep = () => {
    const selectedAddress = addresses.find(addr => addr.id === selectedAddressId);
    const selectedPayment = paymentMethods.find(pm => pm.id === selectedPaymentId);

    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Review Your Order</h2>

        {/* Delivery Address */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Delivery Address
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedAddress && (
              <div className="space-y-1">
                <p className="font-medium">{selectedAddress.name}</p>
                <p className="text-sm text-gray-600">{selectedAddress.phone}</p>
                <p className="text-sm">
                  {selectedAddress.addressLine1}
                  {selectedAddress.addressLine2 && `, ${selectedAddress.addressLine2}`}
                </p>
                <p className="text-sm">
                  {selectedAddress.city}, {selectedAddress.state} - {selectedAddress.pincode}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              Payment Method
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedPayment && (
              <div className="flex items-center gap-3">
                <span className="text-xl">{selectedPayment.icon}</span>
                <span>{selectedPayment.name}</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Order Items */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Order Items ({cartItems.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {cartItems.map((item) => (
              <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-4">
                <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{item.name}</h4>
                  <p className="text-sm text-gray-600">
                    Size: {item.size || 'Free'} | Qty: {item.quantity}
                  </p>
                  <p className="font-medium">₹{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span className={delivery === 0 ? 'text-green-600' : ''}>
                {delivery === 0 ? 'FREE' : `₹${delivery}`}
              </span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>-₹{discount.toLocaleString()}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button
            variant="outline"
            onClick={() => setCurrentStep('payment')}
            className="flex-1"
          >
            Back to Payment
          </Button>
          <Button
            onClick={handlePlaceOrder}
            className="flex-1 bg-[#d4af37] hover:bg-[#d4af37]/90"
          >
            <Shield className="h-4 w-4 mr-2" />
            Place Order
          </Button>
        </div>
      </div>
    );
  };

  const renderSuccessStep = () => (
    <div className="text-center space-y-6 py-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2 }}
        className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto"
      >
        <Check className="h-12 w-12 text-white" />
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-2xl font-bold text-green-600 mb-2">Order Placed Successfully!</h2>
        <p className="text-gray-600">Thank you for shopping with TrendyNaari</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-green-50 p-6 rounded-lg"
      >
        <h3 className="font-semibold mb-2">Order Details</h3>
        <p className="text-sm text-gray-600">Order ID: #TN{Date.now().toString().slice(-6)}</p>
        <p className="text-sm text-gray-600">Amount: ₹{total.toLocaleString()}</p>
        <p className="text-sm text-gray-600">
          Estimated Delivery: {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <p className="text-sm text-gray-600">
          You will receive an order confirmation email shortly.
        </p>
      </motion.div>
    </div>
  );

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">Login Required</h2>
          <p className="text-gray-600 mb-4">Please login to proceed with checkout</p>
          <Button onClick={onBack}>Go Back</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="hover:bg-[#d4af37]/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold text-[#4B1E1E]">
            {currentStep === 'success' ? 'Order Confirmation' : 'Checkout'}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep !== 'success' && renderStepIndicator()}
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 'address' && renderAddressStep()}
                {currentStep === 'payment' && renderPaymentStep()}
                {currentStep === 'review' && renderReviewStep()}
                {currentStep === 'success' && renderSuccessStep()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          {currentStep !== 'success' && (
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {cartItems.slice(0, 3).map((item) => (
                      <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{item.name}</p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                          <p className="text-sm font-medium">₹{(item.price * item.quantity).toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                    {cartItems.length > 3 && (
                      <p className="text-sm text-gray-500">+{cartItems.length - 3} more items</p>
                    )}
                  </div>

                  <Separator />

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery</span>
                      <span className={delivery === 0 ? 'text-green-600' : ''}>
                        {delivery === 0 ? 'FREE' : `₹${delivery}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-₹{discount.toLocaleString()}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>₹{total.toLocaleString()}</span>
                    </div>
                  </div>

                  {delivery === 0 && (
                    <div className="bg-green-50 p-3 rounded-lg">
                      <div className="flex items-center gap-2 text-green-700">
                        <Truck className="h-4 w-4" />
                        <span className="text-sm font-medium">Free Delivery!</span>
                      </div>
                      <p className="text-xs text-green-600 mt-1">
                        Saved ₹99 on delivery charges
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}