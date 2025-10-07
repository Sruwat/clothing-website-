import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, Crown, Sparkles, Users, Globe, Truck, Shield, 
  Phone, Mail, MapPin, Clock, Heart, Star, Zap, Target,
  CheckCircle, HeadphonesIcon, Smartphone, Monitor, Camera,
  RotateCcw, Palette, Award, TrendingUp, Lightbulb
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AboutUsPageProps {
  onBack: () => void;
}

export function AboutUsPage({ onBack }: AboutUsPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <Button 
            onClick={onBack} 
            variant="outline" 
            className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513]/5 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <div className="text-center space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex items-center justify-center mb-4"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center">
                <Crown className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            
            <h1 className="text-5xl font-bold gradient-text">About Trending Closet</h1>
            <p className="text-xl text-[#8B4513]/80 max-w-3xl mx-auto">
              Revolutionizing fashion retail with AI-powered virtual try-on technology and authentic Indian heritage
            </p>
          </div>
        </motion.div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-16"
        >
          <Card className="luxury-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="relative h-80 lg:h-auto">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1756483523684-392e77bc7741?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBldGhuaWMlMjB0cmFkaXRpb25hbCUyMGNsb3RoaW5nJTIwY3VsdHVyYWwlMjBoZXJpdGFnZXxlbnwxfHx8fDE3NTg3OTQxMDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Indian Heritage Fashion"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#8B4513]/20 to-transparent" />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="space-y-6">
                  <Badge className="bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white w-fit">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Luxury Fashion Redefined
                  </Badge>
                  
                  <h2 className="text-3xl font-bold text-[#8B4513]">
                    Where Tradition Meets Innovation
                  </h2>
                  
                  <p className="text-[#8B4513]/80 text-lg leading-relaxed">
                    At Trending Closet, we bridge the gap between India's rich cultural heritage and cutting-edge technology. 
                    Our platform combines authentic traditional craftsmanship with revolutionary virtual try-on experiences, 
                    making fashion more accessible, sustainable, and personalized than ever before.
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-[#8B4513]">AI-Powered Virtual Try-On</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-[#8B4513]">Authentic Indian Heritage</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-[#8B4513]">24/7 Expert Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Virtual Try-On Explanation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold gradient-text mb-4">Virtual Try-On Technology</h2>
            <p className="text-xl text-[#8B4513]/80 max-w-3xl mx-auto">
              Experience the future of online shopping with our revolutionary AI-powered virtual try-on system
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Camera,
                title: "Upload Your Photo",
                description: "Simply upload a full-body photo or use our guided measurement tool",
                step: "01"
              },
              {
                icon: Monitor,
                title: "AI Body Analysis",
                description: "Our AI creates a precise 3D avatar matching your exact measurements",
                step: "02"
              },
              {
                icon: RotateCcw,
                title: "360° Visualization",
                description: "See how clothes fit and move on your virtual avatar in real-time",
                step: "03"
              },
              {
                icon: Palette,
                title: "Perfect Styling",
                description: "Mix, match, and customize colors, sizes, and accessories instantly",
                step: "04"
              }
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
              >
                <Card className="luxury-card text-center h-full">
                  <CardContent className="p-6">
                    <div className="relative mb-6">
                      <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center">
                        <step.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#D2691E] rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {step.step}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-[#8B4513] mb-3">{step.title}</h3>
                    <p className="text-[#8B4513]/70">{step.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Occasion Dressing Guide */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mb-16"
        >
          <Card className="luxury-card overflow-hidden">
            <div className="bg-gradient-to-r from-[#8B4513] via-[#A0522D] to-[#D2691E] p-8 text-white">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Occasion Dressing Made Easy</h2>
                <p className="text-xl opacity-90">
                  Let our AI stylist help you find the perfect outfit for every occasion
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Wedding & Festivals</h3>
                  <p className="opacity-90 text-sm">Elegant lehengas, silk sarees, and traditional jewelry</p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Work & Professional</h3>
                  <p className="opacity-90 text-sm">Smart casuals, elegant kurtis, and contemporary wear</p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Party & Evening</h3>
                  <p className="opacity-90 text-sm">Designer gowns, cocktail dresses, and statement pieces</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Support & Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold gradient-text mb-4">24/7 Support & Services</h2>
            <p className="text-xl text-[#8B4513]/80 max-w-3xl mx-auto">
              Our dedicated team is here to ensure your fashion journey is seamless and enjoyable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: HeadphonesIcon,
                title: "Personal Styling Consultation",
                description: "One-on-one sessions with expert stylists to curate your perfect wardrobe",
                features: ["Virtual appointments", "Style assessments", "Personalized recommendations"]
              },
              {
                icon: Smartphone,
                title: "AI Fashion Assistant",
                description: "Get instant styling advice and outfit suggestions powered by AI",
                features: ["Real-time chat support", "Outfit coordination", "Trend alerts"]
              },
              {
                icon: Truck,
                title: "Premium Delivery & Returns",
                description: "Fast, secure delivery with hassle-free returns and exchanges",
                features: ["Same-day delivery", "Free returns", "Size exchange guarantee"]
              }
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.6 }}
              >
                <Card className="luxury-card h-full">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-br from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-[#8B4513]">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-[#8B4513]/80 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-[#8B4513]/70">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Our Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold gradient-text mb-4">Our Values</h2>
            <p className="text-xl text-[#8B4513]/80 max-w-3xl mx-auto">
              The principles that guide everything we do at Trending Closet
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: "Quality First",
                description: "Premium materials and craftsmanship in every piece"
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description: "Cutting-edge technology to enhance your shopping experience"
              },
              {
                icon: Heart,
                title: "Customer Centric",
                description: "Your satisfaction and style journey is our top priority"
              },
              {
                icon: Globe,
                title: "Cultural Heritage",
                description: "Celebrating and preserving traditional Indian craftsmanship"
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 + index * 0.1, duration: 0.6 }}
              >
                <Card className="luxury-card text-center h-full">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center">
                      <value.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#8B4513] mb-3">{value.title}</h3>
                    <p className="text-[#8B4513]/70">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="mb-16"
        >
          <Card className="luxury-card">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
              <div>
                <h3 className="text-2xl font-bold text-[#8B4513] mb-6">Get In Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#8B4513] mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-[#8B4513]">Our Address</p>
                      <p className="text-[#8B4513]/70">Alpha 1, D 61, Greater Noida, Uttar Pradesh, 201301</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#8B4513] mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-[#8B4513]">Phone Support</p>
                      <p className="text-[#8B4513]/70">+91 9999-XXX-XXX (24/7)</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#8B4513] mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-[#8B4513]">Email Support</p>
                      <p className="text-[#8B4513]/70">support@trendingcloset.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#8B4513] mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-[#8B4513]">Support Hours</p>
                      <p className="text-[#8B4513]/70">24/7 Chat & Virtual Styling Available</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-[#8B4513] mb-6">Why Choose Us?</h3>
                <div className="space-y-3">
                  {[
                    "Revolutionary virtual try-on technology",
                    "Authentic Indian craftsmanship and heritage",
                    "24/7 personal styling consultation",
                    "AI-powered outfit recommendations",
                    "Sustainable and ethical fashion practices",
                    "Premium quality with affordable pricing",
                    "Fast delivery and easy returns",
                    "Size guarantee and perfect fit promise"
                  ].map((reason, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span className="text-[#8B4513]/80">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="text-center"
        >
          <Card className="luxury-card overflow-hidden">
            <div className="bg-gradient-to-r from-[#8B4513] via-[#A0522D] to-[#D2691E] p-12 text-white">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.4, duration: 0.6 }}
                className="space-y-6"
              >
                <h2 className="text-4xl font-bold">Ready to Transform Your Style?</h2>
                <p className="text-xl opacity-90 max-w-2xl mx-auto">
                  Join thousands of fashion lovers who have discovered their perfect style with Trending Closet
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg"
                    className="bg-white text-[#8B4513] hover:bg-white/90"
                    onClick={onBack}
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Start Shopping Now
                  </Button>
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10"
                  >
                    <Camera className="w-5 h-5 mr-2" />
                    Try Virtual Styling
                  </Button>
                </div>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}