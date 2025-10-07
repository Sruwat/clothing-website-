import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingBag, 
  Sparkles,
  Truck,
  Gift,
  Tag,
  CreditCard,
  Lock,
  Heart
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CartItem, getProductById } from '../utils/productData';
import { toast } from 'sonner';

interface CartPageProps {
  cartItems: CartItem[];
  onBack: () => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export function CartPage({ 
  cartItems, 
  onBack, 
  onUpdateQuantity, 
  onRemoveItem, 
  onCheckout
}: CartPageProps) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = appliedPromo === 'WELCOME10' ? subtotal * 0.1 : 0;
  const shipping = subtotal > 2999 ? 0 : 199;
  const total = subtotal - discount + shipping;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'WELCOME10') {
      setAppliedPromo('WELCOME10');
      toast.success('Promo code applied!', {
        description: '10% discount has been applied to your order.',
      });
    } else {
      toast.error('Invalid promo code', {
        description: 'Please check your promo code and try again.',
      });
    }
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    
    // Simulate checkout process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsCheckingOut(false);
    onCheckout();
    
    toast.success('Order placed successfully!', {
      description: 'You will receive a confirmation email shortly.',
    });
  };

  const saveForLater = (item: CartItem) => {
    onRemoveItem(item.id);
    toast.success('Moved to wishlist!', {
      description: `${item.name} has been saved for later.`,
    });
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
        <div className="text-center space-y-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-[#d4af37]/10 rounded-full"
          >
            <ShoppingBag className="h-12 w-12 text-[#d4af37]" />
          </motion.div>
          
          <div>
            <h2 className="text-2xl font-serif text-[#4B1E1E] mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Discover our beautiful collection and add some items to your cart.</p>
            
            <Button
              onClick={onBack}
              className="bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E]"
            >
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    );
  }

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
              Continue Shopping
            </Button>
            <div>
              <h1 className="text-2xl font-serif text-[#4B1E1E]">Shopping Cart</h1>
              <p className="text-gray-600">{cartItems.length} item(s) in your cart</p>
            </div>
          </div>


        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="space-y-2">
                            <ImageWithFallback
                              src={item.image}
                              alt={item.name}
                              className="w-24 h-24 object-cover rounded-lg"
                            />
                            {/* Additional product images */}
                            <div className="grid grid-cols-3 gap-1">
                              {getProductById(item.id)?.images?.slice(1, 4).map((img, idx) => (
                                <ImageWithFallback
                                  key={idx}
                                  src={img}
                                  alt={`${item.name} view ${idx + 2}`}
                                  className="w-7 h-7 object-cover rounded opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                                />
                              )) || (
                                // Fallback additional images
                                ['', '', ''].map((_, idx) => (
                                  <div key={idx} className="w-7 h-7 bg-gray-100 rounded"></div>
                                ))
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex-1 space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-medium text-[#4B1E1E] line-clamp-2">
                                {item.name}
                              </h3>
                              {item.size && (
                                <p className="text-sm text-gray-600">Size: {item.size}</p>
                              )}
                              {item.color && (
                                <p className="text-sm text-gray-600">Color: {item.color}</p>
                              )}
                            </div>
                            
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => onRemoveItem(item.id)}
                              className="text-gray-400 hover:text-red-500"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center border border-gray-200 rounded-lg">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                >
                                  <Minus className="h-3 w-3" />
                                </Button>
                                <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">
                                  {item.quantity}
                                </span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>

                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => saveForLater(item)}
                                className="text-[#d4af37] hover:bg-[#d4af37]/10"
                              >
                                <Heart className="h-4 w-4 mr-1" />
                                Save for later
                              </Button>
                            </div>

                            <div className="text-right">
                              <p className="font-medium text-[#4B1E1E]">
                                ₹{(item.price * item.quantity).toLocaleString()}
                              </p>
                              <p className="text-sm text-gray-600">
                                ₹{item.price.toLocaleString()} each
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Shipping Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-gradient-to-r from-[#d4af37]/10 to-[#4B1E1E]/10 border-[#d4af37]/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Truck className="h-5 w-5 text-[#d4af37]" />
                    <div>
                      {subtotal >= 2999 ? (
                        <p className="text-sm text-green-700">
                          🎉 Congratulations! You get FREE shipping on this order.
                        </p>
                      ) : (
                        <p className="text-sm text-[#4B1E1E]">
                          Add ₹{(2999 - subtotal).toLocaleString()} more to get FREE shipping!
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="sticky top-8">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-medium text-[#4B1E1E]">Order Summary</h3>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span>₹{subtotal.toLocaleString()}</span>
                    </div>

                    {discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount (WELCOME10)</span>
                        <span>-₹{discount.toLocaleString()}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span>
                        {shipping === 0 ? (
                          <span className="text-green-600">FREE</span>
                        ) : (
                          `₹${shipping}`
                        )}
                      </span>
                    </div>

                    <Separator />

                    <div className="flex justify-between text-lg font-medium text-[#4B1E1E]">
                      <span>Total</span>
                      <span>₹{total.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Promo Code */}
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-1"
                        disabled={appliedPromo !== null}
                      />
                      <Button
                        variant="outline"
                        onClick={handleApplyPromo}
                        disabled={appliedPromo !== null || !promoCode}
                        className="border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37]/10"
                      >
                        <Tag className="h-4 w-4 mr-1" />
                        Apply
                      </Button>
                    </div>
                    
                    {appliedPromo && (
                      <div className="flex items-center gap-2 text-sm text-green-600">
                        <Gift className="h-4 w-4" />
                        <span>Promo code "{appliedPromo}" applied</span>
                      </div>
                    )}
                  </div>

                  {/* Checkout Button */}
                  <Button
                    size="lg"
                    className="w-full bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E]"
                    onClick={handleCheckout}
                    disabled={isCheckingOut}
                  >
                    {isCheckingOut ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="mr-2"
                        >
                          <Sparkles className="h-4 w-4" />
                        </motion.div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4 mr-2" />
                        Secure Checkout
                      </>
                    )}
                  </Button>

                  {/* Payment Methods */}
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-2">We accept</p>
                    <div className="flex justify-center gap-2">
                      {['Visa', 'Mastercard', 'RazorPay', 'UPI'].map((method) => (
                        <Badge key={method} variant="outline" className="text-xs">
                          {method}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Security Notice */}
                  <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                    <Lock className="h-3 w-3" />
                    <span>Your payment information is processed securely</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}