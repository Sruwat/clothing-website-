import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Leaf, Recycle, Heart, Globe, Award, Target, TrendingUp, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';

interface SustainabilityPageProps {
  onBack: () => void;
}

export function SustainabilityPage({ onBack }: SustainabilityPageProps) {
  const initiatives = [
    {
      icon: Leaf,
      title: 'Eco-Friendly Materials',
      description: 'We prioritize organic cotton, recycled fabrics, and sustainable fibers in our collections.',
      impact: '70% of our new collections use sustainable materials'
    },
    {
      icon: Recycle,
      title: 'Circular Fashion',
      description: 'Our take-back program allows customers to return old garments for recycling and upcycling.',
      impact: '15,000+ garments recycled in 2023'
    },
    {
      icon: Globe,
      title: 'Carbon Neutral Shipping',
      description: 'All our deliveries are carbon-neutral through verified offset programs and green logistics.',
      impact: '100% carbon-neutral deliveries since 2023'
    },
    {
      icon: Heart,
      title: 'Ethical Manufacturing',
      description: 'We partner only with suppliers who meet our strict ethical and fair labor standards.',
      impact: '50+ certified ethical manufacturing partners'
    },
    {
      icon: Award,
      title: 'Sustainable Packaging',
      description: 'Biodegradable and recyclable packaging materials for all our shipments.',
      impact: '90% reduction in plastic packaging'
    },
    {
      icon: Users,
      title: 'Community Impact',
      description: 'Supporting local artisans and traditional crafts while providing fair employment.',
      impact: '500+ artisans supported nationwide'
    }
  ];

  const goals = [
    {
      title: 'Carbon Neutral Operations',
      description: 'Achieve net-zero carbon emissions across all operations',
      progress: 78,
      target: '2025'
    },
    {
      title: 'Sustainable Materials',
      description: '100% sustainable materials in all collections',
      progress: 65,
      target: '2026'
    },
    {
      title: 'Zero Waste to Landfill',
      description: 'Eliminate all waste sent to landfills',
      progress: 45,
      target: '2027'
    },
    {
      title: 'Water Conservation',
      description: '50% reduction in water usage in manufacturing',
      progress: 32,
      target: '2026'
    }
  ];

  const milestones = [
    {
      year: '2024',
      title: 'Launched Sustainable Fashion Line',
      description: 'Introduced our first 100% organic cotton and recycled fabric collection'
    },
    {
      year: '2023',
      title: 'Carbon Neutral Shipping',
      description: 'Achieved 100% carbon-neutral delivery across all orders'
    },
    {
      year: '2023',
      title: 'Artisan Partnership Program',
      description: 'Partnered with 500+ local artisans to promote traditional crafts'
    },
    {
      year: '2022',
      title: 'Green Packaging Initiative',
      description: 'Eliminated single-use plastics from all packaging'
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
              <h1 className="text-2xl font-bold">Sustainability</h1>
              <p className="text-white/80">Building a sustainable future for fashion</p>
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
              Fashion That Cares for Our Planet
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              At Trending Closet, we believe that beautiful fashion shouldn't come at the cost of our environment. 
              We're committed to sustainable practices that protect our planet while creating stunning clothing 
              that you'll love to wear.
            </p>
          </div>
        </motion.div>

        {/* Sustainability Goals */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-[#8B4513] text-center mb-12">
            Our Sustainability Goals
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {goals.map((goal, index) => (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10 hover:shadow-lg transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-semibold text-[#8B4513]">{goal.title}</h4>
                    <span className="text-sm font-medium text-[#8B4513] bg-[#8B4513]/10 px-2 py-1 rounded">
                      {goal.target}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{goal.description}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span className="font-medium">{goal.progress}%</span>
                    </div>
                    <Progress value={goal.progress} className="h-2" />
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Our Initiatives */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-[#8B4513] text-center mb-12">
            Our Sustainability Initiatives
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initiatives.map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 h-full bg-white/80 backdrop-blur-sm border border-[#8B4513]/10 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                      <initiative.icon className="h-6 w-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-[#8B4513]">{initiative.title}</h4>
                  </div>
                  <p className="text-gray-600 mb-4">{initiative.description}</p>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-sm font-medium text-green-700">{initiative.impact}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-[#8B4513] text-center mb-12">
            Our Sustainability Journey
          </h3>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className={`flex items-center gap-8 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
                >
                  <div className="flex-1">
                    <Card className="p-6 bg-white/80 backdrop-blur-sm border border-[#8B4513]/10">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl font-bold text-[#8B4513]">{milestone.year}</span>
                        <div className="h-px bg-[#8B4513]/20 flex-1" />
                      </div>
                      <h4 className="text-lg font-semibold text-[#8B4513] mb-2">{milestone.title}</h4>
                      <p className="text-gray-600">{milestone.description}</p>
                    </Card>
                  </div>
                  <div className="w-4 h-4 bg-green-500 rounded-full flex-shrink-0" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <Card className="p-8 bg-gradient-to-br from-green-50 to-[#8B4513]/5 border border-[#8B4513]/10">
            <h3 className="text-2xl font-bold text-[#8B4513] mb-6">
              Join Our Sustainability Mission
            </h3>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Together, we can make fashion more sustainable. Every purchase you make supports 
              our commitment to protecting the environment and supporting ethical practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-[#8B4513] hover:bg-[#8B4513]/90 text-white">
                Shop Sustainable Collection
              </Button>
              <Button variant="outline" className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                Learn More About Our Impact
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}