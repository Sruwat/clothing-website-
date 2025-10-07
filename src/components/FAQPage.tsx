import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  MessageCircle, 
  Phone, 
  Mail,
  Package,
  CreditCard,
  Truck,
  RefreshCw,
  Shield,
  Crown,
  Star,
  Clock,
  Globe,
  Users,
  HelpCircle
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface FAQPageProps {
  onBack: () => void;
}

interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
  tags: string[];
  isPopular?: boolean;
}

export function FAQPage({ onBack }: FAQPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const faqCategories = [
    { id: 'all', label: 'All FAQs', icon: <HelpCircle className="w-4 h-4" /> },
    { id: 'orders', label: 'Orders & Shipping', icon: <Package className="w-4 h-4" /> },
    { id: 'payment', label: 'Payment & Pricing', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'returns', label: 'Returns & Exchange', icon: <RefreshCw className="w-4 h-4" /> },
    { id: 'products', label: 'Products & Sizing', icon: <Crown className="w-4 h-4" /> },
    { id: 'account', label: 'Account & Services', icon: <Users className="w-4 h-4" /> },
    { id: 'policies', label: 'Policies & Legal', icon: <Shield className="w-4 h-4" /> }
  ];

  const faqs: FAQ[] = [
    // Orders & Shipping
    {
      id: '1',
      category: 'orders',
      question: 'How long does shipping take?',
      answer: 'Standard shipping takes 3-5 business days within India. Express shipping is available for 1-2 day delivery. International shipping takes 7-14 business days depending on location. We provide tracking information for all orders.',
      tags: ['shipping', 'delivery', 'time'],
      isPopular: true
    },
    {
      id: '2',
      category: 'orders',
      question: 'Can I track my order?',
      answer: 'Yes! Once your order is shipped, you\'ll receive a tracking number via email and SMS. You can track your order in real-time through our "Track Order" page or directly on our shipping partner\'s website.',
      tags: ['tracking', 'order status'],
      isPopular: true
    },
    {
      id: '3',
      category: 'orders',
      question: 'Do you ship internationally?',
      answer: 'Yes, we ship to over 50 countries worldwide. Shipping costs and delivery times vary by location. Custom duties and taxes are the responsibility of the customer and are not included in our shipping fees.',
      tags: ['international', 'global', 'customs']
    },
    {
      id: '4',
      category: 'orders',
      question: 'What if my order is damaged during shipping?',
      answer: 'We take great care in packaging, but if your order arrives damaged, please contact us within 48 hours with photos. We\'ll immediately arrange for a replacement or full refund at no additional cost to you.',
      tags: ['damaged', 'replacement', 'refund']
    },

    // Payment & Pricing
    {
      id: '5',
      category: 'payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit/debit cards (Visa, MasterCard, American Express), UPI, net banking, digital wallets (Paytm, PhonePe, Google Pay), and cash on delivery for orders above ₹500.',
      tags: ['payment', 'cards', 'upi', 'cod'],
      isPopular: true
    },
    {
      id: '6',
      category: 'payment',
      question: 'Is my payment information secure?',
      answer: 'Absolutely! We use 256-bit SSL encryption and are PCI DSS compliant. We never store your payment information on our servers. All transactions are processed through secure payment gateways like Razorpay and PayU.',
      tags: ['security', 'ssl', 'encryption']
    },
    {
      id: '7',
      category: 'payment',
      question: 'Can I use multiple payment methods for one order?',
      answer: 'Currently, we support one payment method per order. However, you can use gift cards or store credits along with your primary payment method to complete your purchase.',
      tags: ['multiple payments', 'gift cards']
    },
    {
      id: '8',
      category: 'payment',
      question: 'Do you offer EMI options?',
      answer: 'Yes! We offer 0% EMI options for 3, 6, 9, and 12 months on orders above ₹3,000 through major banks and credit cards. EMI options are also available through Bajaj Finserv and other financial partners.',
      tags: ['emi', 'installments', 'financing']
    },

    // Returns & Exchange
    {
      id: '9',
      category: 'returns',
      question: 'What is your return policy?',
      answer: 'We offer a 30-day hassle-free return policy. Items must be in original condition with tags attached. Custom-made and personalized items cannot be returned. Return shipping is free for defective items.',
      tags: ['return policy', '30 days', 'conditions'],
      isPopular: true
    },
    {
      id: '10',
      category: 'returns',
      question: 'How do I initiate a return or exchange?',
      answer: 'Log into your account, go to "My Orders", select the item you want to return/exchange, choose your reason, and schedule a pickup. You can also contact our customer service for assistance.',
      tags: ['return process', 'exchange', 'pickup']
    },
    {
      id: '11',
      category: 'returns',
      question: 'When will I receive my refund?',
      answer: 'Refunds are processed within 5-7 business days after we receive and inspect the returned item. The amount will be credited to your original payment method or as store credit, based on your preference.',
      tags: ['refund time', 'processing', 'store credit']
    },
    {
      id: '12',
      category: 'returns',
      question: 'Can I exchange for a different size or color?',
      answer: 'Yes! You can exchange items for different sizes or colors within 30 days, subject to availability. If the new item costs more, you\'ll pay the difference. If it costs less, you\'ll receive a refund.',
      tags: ['size exchange', 'color exchange', 'price difference']
    },

    // Products & Sizing
    {
      id: '13',
      category: 'products',
      question: 'How do I choose the right size?',
      answer: 'Use our detailed size guide available on each product page. We provide measurements in inches and centimeters. For custom pieces, we offer personalized measurement services. When in doubt, contact our style consultants.',
      tags: ['sizing', 'measurements', 'size guide'],
      isPopular: true
    },
    {
      id: '14',
      category: 'products',
      question: 'Are the colors accurate on the website?',
      answer: 'We strive for color accuracy, but slight variations may occur due to lighting and screen settings. For important purchases, we recommend ordering fabric swatches or consulting our customer service team.',
      tags: ['colors', 'accuracy', 'swatches']
    },
    {
      id: '15',
      category: 'products',
      question: 'Do you offer customization services?',
      answer: 'Yes! We offer customization for many of our products including blouse designs, embroidery patterns, and sizing adjustments. Custom orders take 2-3 weeks and require 50% advance payment.',
      tags: ['customization', 'custom orders', 'personalization'],
      isPopular: true
    },
    {
      id: '16',
      category: 'products',
      question: 'What materials do you use?',
      answer: 'We use premium materials including pure silk, handloom cotton, georgette, chiffon, and traditional fabrics. All our products come with material composition details and care instructions.',
      tags: ['materials', 'fabric', 'quality']
    },

    // Account & Services
    {
      id: '17',
      category: 'account',
      question: 'How do I create an account?',
      answer: 'Click "Sign Up" on our homepage, enter your email and create a password. You can also sign up using Google or Facebook. Account creation is free and gives you access to exclusive offers and faster checkout.',
      tags: ['account creation', 'sign up', 'registration']
    },
    {
      id: '18',
      category: 'account',
      question: 'Can I change my delivery address after placing an order?',
      answer: 'You can change your delivery address within 2 hours of placing the order if it hasn\'t been processed yet. Contact our customer service immediately for address changes.',
      tags: ['address change', 'delivery address', 'order modification']
    },
    {
      id: '19',
      category: 'account',
      question: 'Do you offer personal styling services?',
      answer: 'Yes! Our AI-powered styling service and personal stylists can help you choose the perfect outfits. Book a virtual consultation through our app or website. Premium styling services include home visits in select cities.',
      tags: ['styling', 'personal stylist', 'consultation']
    },
    {
      id: '20',
      category: 'account',
      question: 'How do I use my loyalty points?',
      answer: 'Loyalty points are automatically applied at checkout. 100 points = ₹10. You earn 1 point for every ₹10 spent. Points expire after 12 months of inactivity. Check your points balance in your account dashboard.',
      tags: ['loyalty points', 'rewards', 'redemption']
    },

    // Policies & Legal
    {
      id: '21',
      category: 'policies',
      question: 'What is your privacy policy?',
      answer: 'We respect your privacy and never share personal information with third parties without consent. We use data to improve your shopping experience and send relevant updates. You can opt out of communications anytime.',
      tags: ['privacy', 'data protection', 'personal information']
    },
    {
      id: '22',
      category: 'policies',
      question: 'Do you have a warranty on products?',
      answer: 'All our products come with a quality guarantee. Manufacturing defects are covered for 6 months. Jewelry items have a 1-year warranty against tarnishing and craftsmanship issues.',
      tags: ['warranty', 'guarantee', 'defects']
    },
    {
      id: '23',
      category: 'policies',
      question: 'Can I cancel my order?',
      answer: 'You can cancel your order within 2 hours of placing it if it hasn\'t been processed. For orders already in processing, cancellation may not be possible. Custom orders cannot be cancelled once production begins.',
      tags: ['order cancellation', 'cancel order', 'refund']
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const popularFAQs = faqs.filter(faq => faq.isPopular);

  const toggleFAQ = (faqId: string) => {
    setExpandedFAQ(expandedFAQ === faqId ? null : faqId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] to-[#FFFEF7]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-[#8B4513]/10">
        <div className="flex items-center gap-4 p-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-[#8B4513]/10 hover:bg-[#8B4513]/20 flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#8B4513]" />
          </motion.button>
          
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-[#8B4513]">Frequently Asked Questions</h1>
            <p className="text-sm text-gray-600">Find answers to common questions</p>
          </div>

          {/* Quick Contact */}
          <div className="hidden md:flex items-center gap-2">
            <Button variant="outline" size="sm" className="text-[#8B4513] border-[#8B4513]">
              <MessageCircle className="w-4 h-4 mr-1" />
              Chat Support
            </Button>
            <Button variant="outline" size="sm" className="text-[#8B4513] border-[#8B4513]">
              <Phone className="w-4 h-4 mr-1" />
              Call Us
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="relative max-w-2xl mx-auto">
            <Input
              type="text"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 h-12 bg-white border-[#8B4513]/20 focus:border-[#8B4513] focus:ring-[#8B4513]/20 rounded-xl"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </motion.div>

        {/* Popular FAQs */}
        {searchQuery === '' && activeCategory === 'all' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <h2 className="text-xl font-semibold text-[#8B4513] mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Popular Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {popularFAQs.map((faq) => (
                <Card
                  key={faq.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => toggleFAQ(faq.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-800 flex-1 pr-2">{faq.question}</p>
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                        Popular
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs value={activeCategory} onValueChange={setActiveCategory}>
            <TabsList className="grid grid-cols-3 md:grid-cols-7 w-full bg-white/50 mb-6">
              {faqCategories.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id}
                  className="flex items-center gap-1 text-xs md:text-sm"
                >
                  {category.icon}
                  <span className="hidden sm:inline">{category.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={activeCategory}>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-[#8B4513]">
                    {filteredFAQs.length} question{filteredFAQs.length !== 1 ? 's' : ''} found
                  </h3>
                  {searchQuery && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSearchQuery('')}
                      className="text-gray-600"
                    >
                      Clear Search
                    </Button>
                  )}
                </div>

                <AnimatePresence>
                  {filteredFAQs.map((faq, index) => (
                    <motion.div
                      key={faq.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="overflow-hidden">
                        <motion.div
                          className="cursor-pointer"
                          onClick={() => toggleFAQ(faq.id)}
                          whileHover={{ backgroundColor: 'rgba(139, 69, 19, 0.02)' }}
                        >
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <h4 className="font-semibold text-gray-800">{faq.question}</h4>
                                  {faq.isPopular && (
                                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 text-xs">
                                      Popular
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {faq.tags.map((tag) => (
                                    <Badge key={tag} variant="outline" className="text-xs">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <motion.div
                                animate={{ rotate: expandedFAQ === faq.id ? 180 : 0 }}
                                transition={{ duration: 0.3 }}
                              >
                                <ChevronDown className="w-5 h-5 text-gray-500" />
                              </motion.div>
                            </div>

                            <AnimatePresence>
                              {expandedFAQ === faq.id && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="mt-4 pt-4 border-t border-gray-200"
                                >
                                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                                  <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
                                    <span>Was this helpful?</span>
                                    <div className="flex gap-2">
                                      <Button variant="outline" size="sm" className="h-8 px-3">
                                        👍 Yes
                                      </Button>
                                      <Button variant="outline" size="sm" className="h-8 px-3">
                                        👎 No
                                      </Button>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </CardContent>
                        </motion.div>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {filteredFAQs.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                  >
                    <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-600 mb-2">
                      No questions found
                    </h3>
                    <p className="text-gray-500 mb-4">
                      Try adjusting your search terms or browse different categories.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setSearchQuery('')}
                      className="text-[#8B4513] border-[#8B4513]"
                    >
                      Clear Search
                    </Button>
                  </motion.div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12"
        >
          <Card className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
              <p className="text-white/90 mb-6">
                Our customer support team is here to help you 24/7
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" className="bg-white text-[#8B4513] hover:bg-white/90">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Start Live Chat
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#8B4513]">
                  <Phone className="w-4 h-4 mr-2" />
                  Call: +91-XXXX-XXXXXX
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#8B4513]">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}