import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Users, MapPin, Clock, Award, Heart, Target, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface CareersPageProps {
  onBack: () => void;
}

export function CareersPage({ onBack }: CareersPageProps) {
  const openPositions = [
    {
      title: 'Senior Fashion Designer',
      department: 'Design',
      location: 'Greater Noida, UP',
      type: 'Full-time',
      experience: '3-5 years',
      description: 'Lead our design team in creating stunning ethnic and western wear collections.'
    },
    {
      title: 'AI/ML Engineer',
      department: 'Technology',
      location: 'Remote/Hybrid',
      type: 'Full-time',
      experience: '2-4 years',
      description: 'Develop and enhance our AI-powered styling and recommendation systems.'
    },
    {
      title: 'Digital Marketing Manager',
      department: 'Marketing',
      location: 'Greater Noida, UP',
      type: 'Full-time',
      experience: '2-3 years',
      description: 'Drive our digital marketing strategies across social media and e-commerce platforms.'
    },
    {
      title: 'Fashion Stylist',
      department: 'Creative',
      location: 'Greater Noida, UP',
      type: 'Full-time',
      experience: '1-3 years',
      description: 'Provide personalized styling advice and create stunning fashion content.'
    },
    {
      title: 'Supply Chain Coordinator',
      department: 'Operations',
      location: 'Greater Noida, UP',
      type: 'Full-time',
      experience: '2-4 years',
      description: 'Manage and optimize our supply chain operations for seamless delivery.'
    },
    {
      title: 'Customer Experience Specialist',
      department: 'Customer Success',
      location: 'Remote/Hybrid',
      type: 'Full-time',
      experience: '1-2 years',
      description: 'Ensure exceptional customer experiences across all touchpoints.'
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance, mental health support, and wellness programs'
    },
    {
      icon: Target,
      title: 'Growth Opportunities',
      description: 'Career development programs, skill enhancement, and leadership training'
    },
    {
      icon: Users,
      title: 'Team Culture',
      description: 'Inclusive, diverse, and collaborative work environment with team events'
    },
    {
      icon: Award,
      title: 'Recognition',
      description: 'Performance bonuses, employee recognition programs, and career advancement'
    },
    {
      icon: Clock,
      title: 'Work-Life Balance',
      description: 'Flexible working hours, remote work options, and generous time off'
    },
    {
      icon: Sparkles,
      title: 'Fashion Perks',
      description: 'Employee discounts, early access to collections, and styling sessions'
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
              <h1 className="text-2xl font-bold">Careers at Trending Closet</h1>
              <p className="text-white/80">Join our passionate team and shape the future of fashion</p>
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
              Build the Future of Fashion with Us
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              At Trending Closet, we're revolutionizing the fashion industry with AI-powered styling, 
              virtual try-on technology, and personalized shopping experiences. Join our mission to make 
              luxury fashion accessible to everyone.
            </p>
          </div>
        </motion.div>

        {/* Why Work With Us */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-[#8B4513] text-center mb-12">
            Why Choose Trending Closet?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 h-full bg-white/80 backdrop-blur-sm border border-[#8B4513]/10 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center">
                      <benefit.icon className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-[#8B4513]">{benefit.title}</h4>
                  </div>
                  <p className="text-gray-600">{benefit.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Open Positions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-[#8B4513] text-center mb-12">
            Open Positions
          </h3>
          <div className="grid gap-6">
            {openPositions.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10 hover:shadow-lg transition-all duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-4 mb-3">
                        <h4 className="text-xl font-semibold text-[#8B4513]">{position.title}</h4>
                        <span className="px-3 py-1 bg-[#8B4513]/10 text-[#8B4513] rounded-full text-sm">
                          {position.department}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {position.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {position.type}
                        </div>
                        <div className="flex items-center gap-1">
                          <Award className="h-4 w-4" />
                          {position.experience}
                        </div>
                      </div>
                      <p className="text-gray-600">{position.description}</p>
                    </div>
                    <div className="lg:ml-6">
                      <Button className="bg-[#8B4513] hover:bg-[#8B4513]/90 text-white">
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Application Process */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <Card className="p-8 bg-gradient-to-br from-[#8B4513]/5 to-[#A0522D]/5 border border-[#8B4513]/10">
            <h3 className="text-2xl font-bold text-[#8B4513] text-center mb-8">
              Our Hiring Process
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: '1', title: 'Application', desc: 'Submit your resume and cover letter' },
                { step: '2', title: 'Screening', desc: 'Initial phone/video interview' },
                { step: '3', title: 'Assessment', desc: 'Technical or case study evaluation' },
                { step: '4', title: 'Final Interview', desc: 'Meet the team and culture fit' }
              ].map((stage, index) => (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-[#8B4513] text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                    {stage.step}
                  </div>
                  <h4 className="font-semibold text-[#8B4513] mb-2">{stage.title}</h4>
                  <p className="text-sm text-gray-600">{stage.desc}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <Card className="p-8 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
            <h3 className="text-2xl font-bold text-[#8B4513] mb-4">
              Don't See a Perfect Match?
            </h3>
            <p className="text-gray-600 mb-6">
              We're always looking for talented individuals to join our team. 
              Send us your resume and let us know how you can contribute to our mission.
            </p>
            <Button className="bg-[#8B4513] hover:bg-[#8B4513]/90 text-white">
              Send Your Resume
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}