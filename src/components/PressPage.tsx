import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Download, ExternalLink, Trophy, Newspaper, Users, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface PressPageProps {
  onBack: () => void;
}

export function PressPage({ onBack }: PressPageProps) {
  const pressReleases = [
    {
      id: 1,
      title: 'Trending Closet Launches Revolutionary AI-Powered Virtual Try-On Technology',
      date: '2024-01-25',
      category: 'Product Launch',
      excerpt: 'Company introduces cutting-edge 3D virtual try-on feature enabling customers to visualize clothing before purchase.',
      link: '#'
    },
    {
      id: 2,
      title: 'Trending Closet Secures $10M Series A Funding to Expand AI Fashion Platform',
      date: '2024-01-15',
      category: 'Funding',
      excerpt: 'Investment round led by prominent fashion-tech investors to accelerate growth and technology development.',
      link: '#'
    },
    {
      id: 3,
      title: 'Trending Closet Partners with Leading Indian Fashion Designers',
      date: '2024-01-08',
      category: 'Partnership',
      excerpt: 'Strategic partnerships with renowned designers to offer exclusive collections and expand ethnic wear portfolio.',
      link: '#'
    },
    {
      id: 4,
      title: 'Trending Closet Wins "Best Fashion Innovation Award" at Digital India Summit',
      date: '2023-12-20',
      category: 'Award',
      excerpt: 'Recognition for pioneering AI-driven personalized shopping experience in the Indian fashion e-commerce sector.',
      link: '#'
    },
    {
      id: 5,
      title: 'Trending Closet Launches Sustainable Fashion Initiative',
      date: '2023-12-10',
      category: 'Sustainability',
      excerpt: 'New program focuses on eco-friendly materials, ethical sourcing, and carbon-neutral shipping options.',
      link: '#'
    }
  ];

  const mediaKit = [
    {
      title: 'Company Logo Pack',
      description: 'High-resolution logos in various formats',
      size: '2.5 MB',
      format: 'ZIP'
    },
    {
      title: 'Product Images',
      description: 'High-quality product photography',
      size: '15.2 MB',
      format: 'ZIP'
    },
    {
      title: 'Executive Photos',
      description: 'Professional headshots of leadership team',
      size: '5.8 MB',
      format: 'ZIP'
    },
    {
      title: 'Brand Guidelines',
      description: 'Complete brand identity guidelines',
      size: '3.1 MB',
      format: 'PDF'
    }
  ];

  const achievements = [
    {
      icon: Users,
      metric: '500K+',
      label: 'Active Users',
      description: 'Growing customer base across India'
    },
    {
      icon: TrendingUp,
      metric: '300%',
      label: 'YoY Growth',
      description: 'Revenue growth in 2023'
    },
    {
      icon: Trophy,
      metric: '15+',
      label: 'Awards Won',
      description: 'Industry recognition and accolades'
    },
    {
      icon: Newspaper,
      metric: '100+',
      label: 'Media Mentions',
      description: 'Coverage in leading publications'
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
              <h1 className="text-2xl font-bold">Press & Media</h1>
              <p className="text-white/80">Latest news and media resources</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-16"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-[#8B4513] mb-6">
              Latest News & Updates
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Stay updated with the latest developments, partnerships, and innovations at Trending Closet. 
              Download our media kit and access press resources.
            </p>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-[#8B4513] text-center mb-12">
            Company Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 text-center bg-white/80 backdrop-blur-sm border border-[#8B4513]/10 hover:shadow-lg transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center mx-auto mb-4">
                    <achievement.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-[#8B4513] mb-2">{achievement.metric}</div>
                  <div className="font-semibold text-gray-800 mb-2">{achievement.label}</div>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Press Releases */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-[#8B4513] text-center mb-12">
            Press Releases
          </h3>
          <div className="grid gap-6">
            {pressReleases.map((release, index) => (
              <motion.div
                key={release.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10 hover:shadow-lg transition-all duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <Badge variant="secondary" className="bg-[#8B4513]/10 text-[#8B4513]">
                          {release.category}
                        </Badge>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(release.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                      </div>
                      <h4 className="text-xl font-semibold text-[#8B4513] mb-3">{release.title}</h4>
                      <p className="text-gray-600 mb-4">{release.excerpt}</p>
                    </div>
                    <div className="lg:ml-6">
                      <Button 
                        variant="outline" 
                        className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white"
                      >
                        Read More
                        <ExternalLink className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Media Kit */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-[#8B4513] text-center mb-12">
            Media Kit & Resources
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mediaKit.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-[#8B4513] mb-2">{item.title}</h4>
                      <p className="text-gray-600 mb-2">{item.description}</p>
                      <div className="text-sm text-gray-500">
                        Size: {item.size} • Format: {item.format}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className="bg-[#8B4513] hover:bg-[#8B4513]/90 text-white ml-4"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <Card className="p-8 bg-gradient-to-br from-[#8B4513]/5 to-[#A0522D]/5 border border-[#8B4513]/10">
            <h3 className="text-2xl font-bold text-[#8B4513] mb-6">
              Media Inquiries
            </h3>
            <div className="max-w-2xl mx-auto">
              <p className="text-gray-600 mb-6">
                For press inquiries, interview requests, or additional information, 
                please contact our media relations team.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div>
                  <h4 className="font-semibold text-[#8B4513] mb-2">Press Contact</h4>
                  <p className="text-gray-600">
                    Priya Sharma<br />
                    Head of Communications<br />
                    press@trendingcloset.com<br />
                    +91 98765 43210
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-[#8B4513] mb-2">Partnership Inquiries</h4>
                  <p className="text-gray-600">
                    Rajesh Kumar<br />
                    Business Development<br />
                    partnerships@trendingcloset.com<br />
                    +91 98765 43211
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}