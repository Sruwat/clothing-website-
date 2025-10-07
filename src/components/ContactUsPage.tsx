import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Phone, Mail, MapPin, Clock, MessageCircle, Send, HeadphonesIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { PageTransition, FadeInSection, StaggerContainer, StaggerItem } from './PageTransition';

interface ContactUsPageProps {
  onBack: () => void;
}

export function ContactUsPage({ onBack }: ContactUsPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactMethods = [
    {
      title: "Customer Support",
      description: "Get help with orders, returns & general queries",
      icon: HeadphonesIcon,
      contact: "1800-123-TREND (87363)",
      hours: "9 AM - 9 PM (Mon-Sun)",
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "WhatsApp Support",
      description: "Quick assistance via WhatsApp",
      icon: MessageCircle,
      contact: "+91 98765 43210",
      hours: "24/7 Available",
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "Email Support",
      description: "Detailed queries and feedback",
      icon: Mail,
      contact: "support@trendingcloset.com",
      hours: "Response within 24 hours",
      color: "from-purple-500 to-violet-600"
    },
    {
      title: "Store Location",
      description: "Visit our flagship store",
      icon: MapPin,
      contact: "Alpha 1, D 61, Greater Noida",
      hours: "10 AM - 8 PM (Mon-Sun)",
      color: "from-orange-500 to-red-600"
    }
  ];

  const departments = [
    { value: "general", label: "General Inquiry" },
    { value: "orders", label: "Order Related" },
    { value: "returns", label: "Returns & Exchanges" },
    { value: "technical", label: "Technical Support" },
    { value: "feedback", label: "Feedback & Suggestions" },
    { value: "partnership", label: "Business Partnership" }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      category: '',
      message: ''
    });
    
    // Show success message (you can implement toast here)
    alert('Thank you for contacting us! We\'ll get back to you soon.');
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <FadeInSection>
            <div className="flex items-center gap-4 mb-8">
              <Button onClick={onBack} variant="outline" className="border-[#8B4513] text-[#8B4513]">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-3xl font-bold gradient-text flex items-center gap-3">
                  <Phone className="w-8 h-8 text-[#D2691E]" />
                  Contact Us
                </h1>
                <p className="text-[#8B4513]/70">We're here to help! Reach out to us anytime</p>
              </div>
            </div>
          </FadeInSection>

          {/* Contact Methods */}
          <FadeInSection delay={0.2}>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {contactMethods.map((method, index) => (
                <StaggerItem key={method.title}>
                  <Card className="luxury-card h-full">
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${method.color} flex items-center justify-center mx-auto mb-4`}>
                        <method.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-semibold text-[#8B4513] mb-2">{method.title}</h3>
                      <p className="text-[#8B4513]/70 text-sm mb-3">{method.description}</p>
                      <div className="space-y-1">
                        <p className="font-medium text-[#8B4513] text-sm">{method.contact}</p>
                        <Badge variant="outline" className="text-xs">
                          <Clock className="w-3 h-3 mr-1" />
                          {method.hours}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeInSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <FadeInSection delay={0.4}>
              <Card className="luxury-card">
                <CardHeader>
                  <CardTitle className="text-[#8B4513] flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    Send us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#8B4513] mb-2">
                          Full Name *
                        </label>
                        <Input
                          required
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="Your full name"
                          className="border-[#8B4513]/20 focus:ring-[#8B4513]"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-[#8B4513] mb-2">
                          Email Address *
                        </label>
                        <Input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="your.email@example.com"
                          className="border-[#8B4513]/20 focus:ring-[#8B4513]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#8B4513] mb-2">
                          Phone Number
                        </label>
                        <Input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="+91 98765 43210"
                          className="border-[#8B4513]/20 focus:ring-[#8B4513]"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-[#8B4513] mb-2">
                          Category *
                        </label>
                        <Select
                          value={formData.category}
                          onValueChange={(value) => handleInputChange('category', value)}
                          required
                        >
                          <SelectTrigger className="border-[#8B4513]/20">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {departments.map((dept) => (
                              <SelectItem key={dept.value} value={dept.value}>
                                {dept.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#8B4513] mb-2">
                        Subject *
                      </label>
                      <Input
                        required
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        placeholder="Brief description of your inquiry"
                        className="border-[#8B4513]/20 focus:ring-[#8B4513]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#8B4513] mb-2">
                        Message *
                      </label>
                      <Textarea
                        required
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        placeholder="Please provide detailed information about your inquiry..."
                        className="border-[#8B4513]/20 focus:ring-[#8B4513] min-h-[120px]"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white premium-btn"
                    >
                      {isSubmitting ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                        />
                      ) : (
                        <Send className="w-4 h-4 mr-2" />
                      )}
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </FadeInSection>

            {/* Additional Information */}
            <div className="space-y-6">
              {/* Store Location */}
              <FadeInSection delay={0.6}>
                <Card className="luxury-card">
                  <CardHeader>
                    <CardTitle className="text-[#8B4513] flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      Visit Our Store
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold text-[#8B4513] mb-2">Flagship Store</h3>
                        <p className="text-[#8B4513]/70 text-sm">
                          Alpha 1, D 61<br />
                          Greater Noida, Uttar Pradesh<br />
                          PIN: 201301
                        </p>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-[#8B4513] mb-2">Store Hours</h3>
                        <div className="space-y-1 text-sm text-[#8B4513]/70">
                          <p>Monday - Sunday: 10:00 AM - 8:00 PM</p>
                          <p>Public Holidays: 11:00 AM - 6:00 PM</p>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-gradient-to-r from-[#8B4513]/10 to-[#D2691E]/10 rounded-lg">
                        <p className="text-[#8B4513] text-sm">
                          <strong>💡 Pro Tip:</strong> Call ahead to ensure availability of specific items 
                          or to schedule a personal shopping session with our style consultants.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FadeInSection>

              {/* FAQ */}
              <FadeInSection delay={0.8}>
                <Card className="luxury-card">
                  <CardHeader>
                    <CardTitle className="text-[#8B4513]">Frequently Asked Questions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold text-[#8B4513] mb-1">What are your response times?</h3>
                        <p className="text-[#8B4513]/70 text-sm">
                          Phone: Immediate | WhatsApp: Within 15 minutes | Email: Within 24 hours
                        </p>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-[#8B4513] mb-1">Do you offer personal shopping?</h3>
                        <p className="text-[#8B4513]/70 text-sm">
                          Yes! Schedule an appointment for personalized styling and shopping assistance.
                        </p>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-[#8B4513] mb-1">Can I track my order status?</h3>
                        <p className="text-[#8B4513]/70 text-sm">
                          Absolutely! Use our order tracking feature or contact support for real-time updates.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FadeInSection>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}