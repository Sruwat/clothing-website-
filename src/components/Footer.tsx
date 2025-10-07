import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Separator } from './ui/separator';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Share2, 
  Camera, 
  MessageCircle, 
  Play,
  Sparkles,
  Heart,
  Shield,
  Truck,
  RotateCcw,
  CreditCard,
  Crown,
  Star,
  TrendingUp
} from 'lucide-react';

interface FooterProps {
  onPageNavigation?: (page: any) => void;
  onCategoryClick?: (category: string) => void;
}

export function Footer({ onPageNavigation, onCategoryClick }: FooterProps = {}) {
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (!email || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    
    toast.success('Successfully subscribed!', {
      description: 'You\'ll receive updates about new collections and exclusive offers.',
    });
    setEmail('');
  };

  const handleSocialClick = (platform: string) => {
    const socialUrls = {
      'Share': () => {
        if (navigator.share) {
          navigator.share({
            title: 'Trending Closet - Luxury Fashion',
            text: 'Discover luxury fashion with AI-powered styling at Trending Closet',
            url: window.location.href
          });
        } else {
          navigator.clipboard.writeText(window.location.href);
          toast.success('Link copied to clipboard!');
        }
      },
      'Instagram': () => window.open('https://instagram.com/trendingcloset', '_blank'),
      'WhatsApp': () => window.open('https://wa.me/919876543210?text=Hello%20Trending%20Closet!', '_blank'),
      'YouTube': () => window.open('https://youtube.com/@trendingcloset', '_blank')
    };

    if (socialUrls[platform as keyof typeof socialUrls]) {
      socialUrls[platform as keyof typeof socialUrls]();
      if (platform !== 'Share') {
        toast.success(`Opening ${platform}`, {
          description: 'Redirecting to our social media page...',
        });
      }
    }
  };

  const handleContactClick = (type: 'phone' | 'email' | 'location') => {
    switch (type) {
      case 'phone':
        window.open('tel:+919876543210', '_blank');
        toast.success('Calling...', {
          description: 'Opening your default calling app',
        });
        break;
      case 'email':
        window.open('mailto:hello@trendingcloset.com', '_blank');
        toast.success('Opening email...', {
          description: 'Opening your default email app',
        });
        break;
      case 'location':
        window.open('https://maps.google.com?q=Alpha+1,+D+61,+Greater+Noida,+UP+201301', '_blank');
        toast.success('Opening maps...', {
          description: 'Showing store location on Google Maps',
        });
        break;
    }
  };
  const footerLinks = {
    shop: [
      { name: 'Attire', action: () => onPageNavigation?.('attire') },
      { name: 'Accessories', action: () => onPageNavigation?.('accessories') },
      { name: 'Footwear', action: () => onPageNavigation?.('footwear') },
      { name: 'Women Ethnic', action: () => onPageNavigation?.('women-ethnic') },
      { name: 'Men Ethnic', action: () => onPageNavigation?.('men-ethnic') },
      { name: 'Kids', action: () => onPageNavigation?.('kids') },
      { name: 'Sale', action: () => onPageNavigation?.('sale') }
    ],
    help: [
      { name: 'Size Guide', action: () => onPageNavigation?.('size-guide') },
      { name: 'Shipping Info', action: () => onPageNavigation?.('shipping-info') },
      { name: 'Returns & Exchange', action: () => onPageNavigation?.('returns-exchange') },
      { name: 'Track Your Order', action: () => onPageNavigation?.('track-order') },
      { name: 'Care Instructions', action: () => onPageNavigation?.('care-instructions') },
      { name: 'FAQ', action: () => onPageNavigation?.('faq') },
      { name: 'Contact Us', action: () => onPageNavigation?.('contact-us') }
    ],
    company: [
      { name: 'About Us', action: () => onPageNavigation?.('about-us') },
      { name: 'Careers', action: () => onPageNavigation?.('careers') },
      { name: 'Press', action: () => onPageNavigation?.('press') },
      { name: 'Sustainability', action: () => onPageNavigation?.('sustainability') },
      { name: 'Privacy Policy', action: () => onPageNavigation?.('privacy-policy') },
      { name: 'Terms of Service', action: () => onPageNavigation?.('terms-of-service') },
      { name: 'Blog', action: () => onPageNavigation?.('blog') }
    ]
  };

  const features = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'On orders above ₹2999'
    },
    {
      icon: RotateCcw,
      title: 'Easy Returns',
      description: '30-day return policy'
    },
    {
      icon: Shield,
      title: 'Authentic Products',
      description: '100% genuine guarantee'
    },
    {
      icon: CreditCard,
      title: 'Secure Payments',
      description: 'Multiple payment options'
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-[#8B4513] via-[#A0522D] to-[#8B4513] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,255,255,0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
                           radial-gradient(circle at 40% 70%, rgba(255,255,255,0.05) 0%, transparent 50%)`
        }} />
      </div>

      {/* Features Section */}
      <div className="border-b border-white/10 relative z-10">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Crown className="w-8 h-8 text-[#D2691E]" />
              <h2 className="text-3xl font-bold gradient-text">Premium Benefits</h2>
              <Crown className="w-8 h-8 text-[#D2691E]" />
            </div>
            <p className="text-white/80 max-w-2xl mx-auto">
              Experience luxury shopping with exclusive benefits designed for our valued customers
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="text-center group cursor-pointer"
              >
                <motion.div 
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#D2691E] to-[#B8860B] rounded-full mb-6 relative overflow-hidden"
                  whileHover={{ rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                  <feature.icon className="h-8 w-8 text-white relative z-10" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: -100 }}
                    animate={{ x: 100 }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  />
                </motion.div>
                <h3 className="font-semibold mb-3 text-lg group-hover:text-[#D2691E] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-white/70 group-hover:text-white/90 transition-colors">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <motion.div 
                  className="w-12 h-12 bg-gradient-to-br from-[#D2691E] to-[#B8860B] rounded-xl flex items-center justify-center relative overflow-hidden"
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                  <Crown className="w-7 h-7 text-white relative z-10" />
                </motion.div>
                <div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-[#FBF8F3] bg-clip-text text-transparent">
                    Trending Closet
                  </h2>
                  <div className="flex items-center gap-2">
                    <p className="text-[#D2691E] font-medium">Luxury Fashion</p>
                    <TrendingUp className="w-4 h-4 text-[#D2691E]" />
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-[#B8860B] fill-[#B8860B]" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <p className="text-white/80 mb-6 leading-relaxed">
                Discover luxury fashion with AI-powered styling. From ethnic wear to western attire, 
                footwear to accessories - find your perfect style with virtual try-on and personalized recommendations.
              </p>

              {/* Newsletter Signup */}
              <div className="space-y-4">
                <h3 className="font-medium">Stay Updated</h3>
                <div className="flex gap-2">
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:ring-[#D2691E]"
                    onKeyPress={(e) => e.key === 'Enter' && handleSubscribe()}
                  />
                  <Button 
                    onClick={handleSubscribe}
                    className="bg-[#D2691E] hover:bg-[#D2691E]/90 text-white premium-btn"
                  >
                    Subscribe
                  </Button>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 mt-6">
                {[
                  { Icon: Share2, name: 'Share', platform: 'Share' },
                  { Icon: Camera, name: 'Instagram', platform: 'Instagram' },
                  { Icon: MessageCircle, name: 'WhatsApp', platform: 'WhatsApp' },
                  { Icon: Play, name: 'YouTube', platform: 'YouTube' }
                ].map((social, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleSocialClick(social.platform)}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D2691E] transition-colors"
                    title={social.name}
                  >
                    <social.Icon className="h-5 w-5" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Shop Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="font-medium mb-4">Shop</h3>
              <ul className="space-y-2">
                {footerLinks.shop.map((link, index) => (
                  <li key={index}>
                    <motion.button
                      onClick={() => {
                        link.action();
                        toast.success(`Browsing ${link.name}`, {
                          description: 'Loading products...',
                          duration: 1500
                        });
                      }}
                      whileHover={{ x: 4, scale: 1.02 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-white/70 hover:text-[#D2691E] transition-all duration-300 text-sm text-left w-full py-2 px-3 -mx-3 rounded-lg hover:bg-white/5 relative group"
                    >
                      <span className="relative z-10">{link.name}</span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-[#D2691E]/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100"
                        initial={{ scale: 0.8 }}
                        whileHover={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Help Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="font-medium mb-4">Help</h3>
              <ul className="space-y-2">
                {footerLinks.help.map((link, index) => (
                  <li key={index}>
                    <motion.button
                      onClick={() => {
                        link.action();
                        toast.success(`Opening ${link.name}`, {
                          description: 'Loading help page...',
                          duration: 1500
                        });
                      }}
                      whileHover={{ x: 4, scale: 1.02 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-white/70 hover:text-[#D2691E] transition-all duration-300 text-sm text-left w-full py-2 px-3 -mx-3 rounded-lg hover:bg-white/5 relative group"
                    >
                      <span className="relative z-10">{link.name}</span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-[#D2691E]/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100"
                        initial={{ scale: 0.8 }}
                        whileHover={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Company Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="font-medium mb-4">Company</h3>
              <ul className="space-y-2">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <motion.button
                      onClick={() => {
                        link.action();
                        toast.success(`Opening ${link.name}`, {
                          description: 'Loading page...',
                          duration: 1500
                        });
                      }}
                      whileHover={{ x: 4, scale: 1.02 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-white/70 hover:text-[#D2691E] transition-all duration-300 text-sm text-left w-full py-2 px-3 -mx-3 rounded-lg hover:bg-white/5 relative group"
                    >
                      <span className="relative z-10">{link.name}</span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-[#D2691E]/10 to-transparent rounded-lg opacity-0 group-hover:opacity-100"
                        initial={{ scale: 0.8 }}
                        whileHover={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.button
              onClick={() => handleContactClick('location')}
              className="flex items-center gap-3 text-left hover:bg-white/5 p-3 rounded-lg transition-colors group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <MapPin className="h-5 w-5 text-[#D2691E] flex-shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <p className="text-sm text-white/70 group-hover:text-white/90">Visit our store</p>
                <p className="text-sm group-hover:text-[#D2691E]">Alpha 1, D 61, Greater Noida, UP 201301</p>
              </div>
            </motion.button>
            
            <motion.button
              onClick={() => handleContactClick('phone')}
              className="flex items-center gap-3 text-left hover:bg-white/5 p-3 rounded-lg transition-colors group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Phone className="h-5 w-5 text-[#d4af37] flex-shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <p className="text-sm text-white/70 group-hover:text-white/90">Call us</p>
                <p className="text-sm group-hover:text-[#d4af37]">+91 98765 43210</p>
              </div>
            </motion.button>
            
            <motion.button
              onClick={() => handleContactClick('email')}
              className="flex items-center gap-3 text-left hover:bg-white/5 p-3 rounded-lg transition-colors group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail className="h-5 w-5 text-[#d4af37] flex-shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <p className="text-sm text-white/70 group-hover:text-white/90">Email us</p>
                <p className="text-sm group-hover:text-[#d4af37]">hello@trendingcloset.com</p>
              </div>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm text-white/70 text-center md:text-left"
            >
              © 2024 Trending Closet. All rights reserved. Made with{' '}
              <Heart className="inline h-4 w-4 text-red-400 fill-red-400" /> in India
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg"
                alt="Visa"
                className="h-6 opacity-70"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
                alt="Mastercard"
                className="h-6 opacity-70"
              />
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg"
                alt="Razorpay"
                className="h-6 opacity-70"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}