import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, FileText, ShoppingCart, CreditCard, Truck, RotateCcw, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface TermsOfServicePageProps {
  onBack: () => void;
}

export function TermsOfServicePage({ onBack }: TermsOfServicePageProps) {
  const sections = [
    {
      icon: FileText,
      title: 'Acceptance of Terms',
      content: [
        'By accessing and using the Trending Closet website and services, you accept and agree to be bound by these Terms of Service',
        'If you do not agree to these terms, please do not use our services',
        'We reserve the right to modify these terms at any time with notice to users',
        'Continued use of our services after changes constitutes acceptance of new terms'
      ]
    },
    {
      icon: ShoppingCart,
      title: 'Product Information and Ordering',
      content: [
        'We strive to display product colors, features, and specifications as accurately as possible',
        'Actual products may vary slightly from images due to lighting and monitor settings',
        'All products are subject to availability and we reserve the right to limit quantities',
        'Prices are subject to change without notice and are displayed in Indian Rupees (INR)',
        'We reserve the right to refuse or cancel orders at our discretion'
      ]
    },
    {
      icon: CreditCard,
      title: 'Payment Terms',
      content: [
        'Payment must be received before products are shipped',
        'We accept major credit cards, debit cards, UPI, net banking, and digital wallets',
        'All payments are processed through secure, encrypted payment gateways',
        'You are responsible for all charges incurred on your account',
        'In case of payment failure, orders will be automatically cancelled'
      ]
    },
    {
      icon: Truck,
      title: 'Shipping and Delivery',
      content: [
        'Shipping costs and delivery times vary based on location and selected shipping method',
        'We ship to addresses within India only',
        'Delivery timeframes are estimates and not guaranteed',
        'Risk of loss and title for products pass to you upon delivery',
        'You must provide accurate shipping information; we are not responsible for delays due to incorrect addresses'
      ]
    },
    {
      icon: RotateCcw,
      title: 'Returns and Exchanges',
      content: [
        'Returns are accepted within 30 days of delivery for most items',
        'Items must be in original condition with tags attached and original packaging',
        'Custom or personalized items cannot be returned unless defective',
        'Return shipping costs are the responsibility of the customer unless item is defective',
        'Refunds will be processed within 7-10 business days after return is received and inspected'
      ]
    },
    {
      icon: Shield,
      title: 'User Conduct and Responsibilities',
      content: [
        'You must provide accurate and complete information when creating an account',
        'You are responsible for maintaining the confidentiality of your account credentials',
        'You agree not to use our services for any unlawful or prohibited purposes',
        'You may not attempt to interfere with or disrupt our services or security features',
        'You agree not to post inappropriate content in reviews or communications'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white sticky top-0 z-50 shadow-lg"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Terms of Service</h1>
              <p className="text-white/80">Please read these terms carefully</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-8">
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <Card className="p-8 bg-gradient-to-br from-[#8B4513]/5 to-[#A0522D]/5 border border-[#8B4513]/10">
            <h2 className="text-3xl font-bold text-[#8B4513] mb-6">
              Terms of Service
            </h2>
            <p className="text-gray-600 mb-4">
              <strong>Last updated:</strong> January 26, 2024
            </p>
            <p className="text-gray-600 mb-6">
              Welcome to Trending Closet. These Terms of Service ("Terms") govern your use of our website, 
              mobile application, and services (collectively, the "Service") operated by Trending Closet 
              ("us", "we", or "our").
            </p>
            <p className="text-gray-600">
              Please read these Terms carefully before using our Service. Your access to and use of the 
              Service is conditioned on your acceptance of and compliance with these Terms.
            </p>
          </Card>
        </motion.div>

        {/* Terms Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center">
                    <section.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#8B4513]">{section.title}</h3>
                </div>
                <div className="space-y-3">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0" />
                      <p className="text-gray-600">{item}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Intellectual Property */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
            <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Intellectual Property Rights</h3>
            <p className="text-gray-600 mb-4">
              The Service and its original content, features, and functionality are and will remain the 
              exclusive property of Trending Closet and its licensors. The Service is protected by copyright, 
              trademark, and other laws. Our trademarks and trade dress may not be used without our prior 
              written consent.
            </p>
            <div className="space-y-2">
              {[
                'All content on our website, including text, graphics, logos, and images, is our property',
                'You may not reproduce, distribute, or create derivative works without permission',
                'Product reviews and user-generated content remain subject to our moderation policies',
                'Any feedback or suggestions you provide may be used by us without compensation'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Limitation of Liability */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8"
        >
          <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
            <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Limitation of Liability</h3>
            <p className="text-gray-600 mb-4">
              To the maximum extent permitted by applicable law, in no event shall Trending Closet, 
              its directors, employees, partners, or agents be liable for any indirect, incidental, 
              special, consequential, or punitive damages.
            </p>
            <div className="space-y-2">
              {[
                'Our total liability shall not exceed the amount paid by you for the specific product or service',
                'We do not warrant that our service will be uninterrupted or error-free',
                'We are not responsible for third-party content or services linked from our website',
                'Some jurisdictions do not allow the exclusion of certain warranties or limitation of liability'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Governing Law */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-8"
        >
          <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
            <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Governing Law and Dispute Resolution</h3>
            <p className="text-gray-600 mb-4">
              These Terms shall be interpreted and governed by the laws of India. Any disputes arising 
              from these Terms or your use of our Service shall be subject to the exclusive jurisdiction 
              of the courts in Greater Noida, Uttar Pradesh, India.
            </p>
            <div className="space-y-2">
              {[
                'We encourage resolution of disputes through direct communication first',
                'Mediation may be attempted before formal legal proceedings',
                'Class action lawsuits are waived to the extent permitted by law',
                'Any legal proceedings must be commenced within one year of the dispute arising'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mt-12"
        >
          <Card className="p-8 bg-gradient-to-br from-[#8B4513]/5 to-[#A0522D]/5 border border-[#8B4513]/10 text-center">
            <h3 className="text-2xl font-bold text-[#8B4513] mb-6">
              Questions About These Terms?
            </h3>
            <p className="text-gray-600 mb-6">
              If you have any questions about these Terms of Service, please contact us using the 
              information below.
            </p>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-[#8B4513] mb-2">Legal Department</h4>
                <p className="text-gray-600">
                  Email: legal@trendingcloset.com<br />
                  Phone: +91 98765 43210<br />
                  Address: Alpha 1, D 61, Greater Noida, UP 201301, India
                </p>
              </div>
              <Button className="bg-[#8B4513] hover:bg-[#8B4513]/90 text-white">
                Contact Legal Team
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}