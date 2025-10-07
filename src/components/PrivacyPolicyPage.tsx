import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Shield, Lock, Eye, Database, Cookie, Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface PrivacyPolicyPageProps {
  onBack: () => void;
}

export function PrivacyPolicyPage({ onBack }: PrivacyPolicyPageProps) {
  const sections = [
    {
      icon: Database,
      title: 'Information We Collect',
      content: [
        'Personal Information: Name, email address, phone number, shipping address, and payment information',
        'Account Information: Username, password, preferences, and purchase history',
        'Technical Information: IP address, browser type, device information, and usage data',
        'Behavioral Data: Pages visited, products viewed, search queries, and interaction patterns',
        'Communication Data: Customer service interactions, reviews, and feedback'
      ]
    },
    {
      icon: Eye,
      title: 'How We Use Your Information',
      content: [
        'Process and fulfill your orders and provide customer service',
        'Personalize your shopping experience with AI-powered recommendations',
        'Send you important updates about your orders and account',
        'Improve our products, services, and user experience',
        'Analyze usage patterns to enhance our platform functionality',
        'Comply with legal obligations and prevent fraudulent activities'
      ]
    },
    {
      icon: Lock,
      title: 'Information Sharing',
      content: [
        'We do not sell, rent, or share your personal information with third parties for marketing purposes',
        'Service Providers: We share information with trusted partners who help us operate our business',
        'Payment Processors: Secure payment information is shared with certified payment gateways',
        'Legal Compliance: We may disclose information when required by law or to protect our rights',
        'Business Transfers: Information may be transferred in case of merger or acquisition'
      ]
    },
    {
      icon: Shield,
      title: 'Data Security',
      content: [
        'Industry-standard encryption for all data transmission and storage',
        'Regular security audits and vulnerability assessments',
        'Secure servers with 24/7 monitoring and access controls',
        'Employee training on data protection and privacy practices',
        'Incident response procedures for any security breaches',
        'Compliance with international data protection standards'
      ]
    },
    {
      icon: Cookie,
      title: 'Cookies and Tracking',
      content: [
        'Essential Cookies: Required for basic website functionality and security',
        'Analytics Cookies: Help us understand how you use our website',
        'Preference Cookies: Remember your settings and customizations',
        'Marketing Cookies: Used to show relevant advertisements and content',
        'Third-party Cookies: From partners like Google Analytics and payment processors',
        'You can manage cookie preferences through your browser settings'
      ]
    },
    {
      icon: Mail,
      title: 'Your Rights',
      content: [
        'Access: Request a copy of the personal information we hold about you',
        'Correction: Ask us to update or correct inaccurate information',
        'Deletion: Request deletion of your personal information (subject to legal requirements)',
        'Portability: Receive your data in a structured, commonly used format',
        'Opt-out: Unsubscribe from marketing communications at any time',
        'Complaints: Contact regulatory authorities if you have concerns about our practices'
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
              <h1 className="text-2xl font-bold">Privacy Policy</h1>
              <p className="text-white/80">Your privacy is our priority</p>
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
              Privacy Policy
            </h2>
            <p className="text-gray-600 mb-4">
              <strong>Last updated:</strong> January 26, 2024
            </p>
            <p className="text-gray-600 mb-6">
              At Trending Closet, we are committed to protecting your privacy and ensuring the security 
              of your personal information. This Privacy Policy explains how we collect, use, share, and 
              protect your information when you use our website, mobile application, and services.
            </p>
            <p className="text-gray-600">
              By using our services, you agree to the collection and use of information in accordance 
              with this policy. We encourage you to read this policy carefully and contact us if you 
              have any questions.
            </p>
          </Card>
        </motion.div>

        {/* Policy Sections */}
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

        {/* Data Retention */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
            <h3 className="text-2xl font-bold text-[#8B4513] mb-4">Data Retention</h3>
            <p className="text-gray-600 mb-4">
              We retain your personal information only for as long as necessary to fulfill the purposes 
              outlined in this Privacy Policy, unless a longer retention period is required by law. 
              The criteria we use to determine retention periods include:
            </p>
            <div className="space-y-2">
              {[
                'Account Information: Retained while your account is active and for 3 years after closure',
                'Transaction Data: Kept for 7 years for tax and legal compliance purposes',
                'Marketing Data: Retained until you opt-out or for 2 years of inactivity',
                'Technical Logs: Automatically deleted after 12 months'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#8B4513] rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* International Transfers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8"
        >
          <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
            <h3 className="text-2xl font-bold text-[#8B4513] mb-4">International Data Transfers</h3>
            <p className="text-gray-600 mb-4">
              Your information may be transferred to and processed in countries other than your country 
              of residence. We ensure that such transfers comply with applicable data protection laws 
              and implement appropriate safeguards, including:
            </p>
            <div className="space-y-2">
              {[
                'Standard Contractual Clauses approved by regulatory authorities',
                'Adequacy decisions recognizing equivalent protection levels',
                'Certification schemes and codes of conduct',
                'Specific safeguards for sensitive personal information'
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
          transition={{ delay: 1.0 }}
          className="mt-12"
        >
          <Card className="p-8 bg-gradient-to-br from-[#8B4513]/5 to-[#A0522D]/5 border border-[#8B4513]/10 text-center">
            <h3 className="text-2xl font-bold text-[#8B4513] mb-6">
              Questions About This Policy?
            </h3>
            <p className="text-gray-600 mb-6">
              If you have any questions about this Privacy Policy or how we handle your personal 
              information, please don't hesitate to contact us.
            </p>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-[#8B4513] mb-2">Privacy Officer</h4>
                <p className="text-gray-600">
                  Email: privacy@trendingcloset.com<br />
                  Phone: +91 98765 43210<br />
                  Address: Alpha 1, D 61, Greater Noida, UP 201301, India
                </p>
              </div>
              <Button className="bg-[#8B4513] hover:bg-[#8B4513]/90 text-white">
                Contact Privacy Team
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}