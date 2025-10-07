import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Droplet, 
  Thermometer, 
  Wind, 
  Sun, 
  Shirt, 
  Gem, 
  Crown,
  AlertCircle,
  CheckCircle2,
  Hand,
  Scissors,
  Sparkles,
  Shield
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';

interface CareInstructionsPageProps {
  onBack: () => void;
}

export function CareInstructionsPage({ onBack }: CareInstructionsPageProps) {
  const [selectedFabric, setSelectedFabric] = useState('silk');

  const fabricTypes = [
    {
      id: 'silk',
      name: 'Silk & Sarees',
      icon: <Crown className="w-5 h-5" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'cotton',
      name: 'Cotton Wear',
      icon: <Shirt className="w-5 h-5" />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'embroidered',
      name: 'Embroidered Items',
      icon: <Sparkles className="w-5 h-5" />,
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: 'jewelry',
      name: 'Jewelry',
      icon: <Gem className="w-5 h-5" />,
      color: 'from-emerald-500 to-teal-500'
    }
  ];

  const careInstructions = {
    silk: {
      washing: [
        'Dry clean only for best results',
        'If hand washing, use cold water (below 30°C)',
        'Use mild detergent specifically for silk',
        'Never wring or twist silk fabric',
        'Rinse thoroughly in cold water'
      ],
      drying: [
        'Always dry in shade, never direct sunlight',
        'Lay flat on clean towel to dry',
        'Avoid hanging wet silk as it may stretch',
        'Ensure complete drying before storage'
      ],
      ironing: [
        'Iron on reverse side while slightly damp',
        'Use silk/low heat setting',
        'Place a cloth between iron and fabric',
        'Never use steam on silk',
        'Iron in the direction of fabric grain'
      ],
      storage: [
        'Store in breathable cotton bags',
        'Avoid plastic bags which can trap moisture',
        'Keep away from direct sunlight',
        'Use acid-free tissue paper for folding',
        'Store in cool, dry place'
      ],
      warnings: [
        'Never use bleach or harsh chemicals',
        'Avoid exposure to deodorants and perfumes',
        'Don\'t store in damp conditions',
        'Keep away from rough surfaces'
      ]
    },
    cotton: {
      washing: [
        'Machine wash in cold or warm water',
        'Use gentle cycle for delicate cotton items',
        'Separate dark and light colors',
        'Use mild detergent',
        'Pre-treat stains before washing'
      ],
      drying: [
        'Air dry for best fabric longevity',
        'Machine dry on low heat if needed',
        'Remove while slightly damp to prevent wrinkles',
        'Shake out before hanging'
      ],
      ironing: [
        'Iron while slightly damp for easier pressing',
        'Use medium to high heat setting',
        'Iron on reverse side for printed fabrics',
        'Use steam for stubborn wrinkles'
      ],
      storage: [
        'Ensure items are completely dry before storing',
        'Use hangers for structured pieces',
        'Fold casual items with tissue paper',
        'Store in well-ventilated area'
      ],
      warnings: [
        'Cotton may shrink in hot water',
        'Avoid over-drying in machine',
        'Check care labels for specific instructions'
      ]
    },
    embroidered: {
      washing: [
        'Professional dry cleaning recommended',
        'If hand washing, turn inside out',
        'Use cold water and gentle detergent',
        'Gently swish, don\'t scrub embroidery',
        'Test colorfastness in hidden area first'
      ],
      drying: [
        'Lay flat with embroidery face up',
        'Use padded surface to protect raised work',
        'Avoid direct sunlight',
        'Never wring or twist'
      ],
      ironing: [
        'Iron on reverse side only',
        'Use pressing cloth over embroidery',
        'Low to medium heat setting',
        'Press, don\'t drag the iron',
        'Use padded ironing surface'
      ],
      storage: [
        'Store flat with tissue paper over embroidery',
        'Use acid-free materials',
        'Avoid folding through embroidered areas',
        'Inspect periodically for loose threads'
      ],
      warnings: [
        'Never iron directly on embroidery',
        'Avoid chemical stain removers',
        'Handle with clean hands only',
        'Don\'t pull on loose threads'
      ]
    },
    jewelry: {
      washing: [
        'Clean with soft, dry cloth after each use',
        'Use jewelry cleaning solution for deep cleaning',
        'Avoid water for costume jewelry',
        'Professional cleaning for precious metals',
        'Clean gemstones with appropriate methods'
      ],
      drying: [
        'Air dry completely before storing',
        'Use soft cloth to pat dry',
        'Ensure no moisture in crevices',
        'Polish with jewelry cloth when dry'
      ],
      ironing: [
        'Not applicable for jewelry items',
        'Store separately from clothing',
        'Avoid heat exposure',
        'Handle with care during garment preparation'
      ],
      storage: [
        'Individual pouches for each piece',
        'Use anti-tarnish strips for silver',
        'Store in cool, dry place',
        'Avoid direct contact between pieces',
        'Organize by type and frequency of use'
      ],
      warnings: [
        'Keep away from chemicals and perfumes',
        'Remove before swimming or bathing',
        'Avoid extreme temperatures',
        'Professional maintenance for valuable pieces',
        'Check clasps and settings regularly'
      ]
    }
  };

  const generalTips = [
    {
      icon: <Shield className="w-5 h-5 text-green-600" />,
      title: 'Stain Prevention',
      tips: [
        'Apply deodorant and perfume before dressing',
        'Use dress shields for valuable garments',
        'Treat stains immediately',
        'Keep stain removal kit handy'
      ]
    },
    {
      icon: <Wind className="w-5 h-5 text-blue-600" />,
      title: 'Seasonal Storage',
      tips: [
        'Clean before long-term storage',
        'Use cedar blocks for moths',
        'Rotate stored items periodically',
        'Check humidity levels regularly'
      ]
    },
    {
      icon: <Hand className="w-5 h-5 text-purple-600" />,
      title: 'Handling',
      tips: [
        'Always handle with clean hands',
        'Support weight of heavy garments',
        'Use proper hangers for shape',
        'Avoid pulling on delicate areas'
      ]
    }
  ];

  const currentInstructions = careInstructions[selectedFabric as keyof typeof careInstructions];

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
          
          <div>
            <h1 className="text-2xl font-bold text-[#8B4513]">Care Instructions</h1>
            <p className="text-sm text-gray-600">Keep your luxury items in perfect condition</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        {/* Fabric Type Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-xl font-semibold text-[#8B4513] mb-4">Select Fabric Type</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {fabricTypes.map((fabric) => (
              <motion.button
                key={fabric.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedFabric(fabric.id)}
                className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                  selectedFabric === fabric.id
                    ? 'border-[#8B4513] bg-[#8B4513]/10'
                    : 'border-gray-200 bg-white hover:border-[#8B4513]/50'
                }`}
              >
                <div className={`w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-r ${fabric.color} flex items-center justify-center text-white`}>
                  {fabric.icon}
                </div>
                <p className="font-medium text-gray-800">{fabric.name}</p>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Care Instructions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedFabric}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Tabs defaultValue="washing" className="mb-8">
              <TabsList className="grid grid-cols-4 w-full bg-white/50">
                <TabsTrigger value="washing" className="flex items-center gap-2">
                  <Droplet className="w-4 h-4" />
                  Washing
                </TabsTrigger>
                <TabsTrigger value="drying" className="flex items-center gap-2">
                  <Wind className="w-4 h-4" />
                  Drying
                </TabsTrigger>
                <TabsTrigger value="ironing" className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4" />
                  Ironing
                </TabsTrigger>
                <TabsTrigger value="storage" className="flex items-center gap-2">
                  <Sun className="w-4 h-4" />
                  Storage
                </TabsTrigger>
              </TabsList>

              {Object.entries(currentInstructions).filter(([key]) => key !== 'warnings').map(([key, instructions]) => (
                <TabsContent key={key} value={key} className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-[#8B4513]">
                        {key === 'washing' && <Droplet className="w-5 h-5" />}
                        {key === 'drying' && <Wind className="w-5 h-5" />}
                        {key === 'ironing' && <Thermometer className="w-5 h-5" />}
                        {key === 'storage' && <Sun className="w-5 h-5" />}
                        {key.charAt(0).toUpperCase() + key.slice(1)} Instructions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {instructions.map((instruction: string, index: number) => (
                          <motion.li
                            key={index}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-3"
                          >
                            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{instruction}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>
        </AnimatePresence>

        {/* Warnings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <Card className="border-orange-200 bg-orange-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-orange-800">
                <AlertCircle className="w-5 h-5" />
                Important Warnings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {currentInstructions.warnings.map((warning: string, index: number) => (
                  <li key={index} className="flex items-start gap-3 text-orange-700">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{warning}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* General Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-xl font-semibold text-[#8B4513] mb-4">General Care Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {generalTips.map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {tip.icon}
                      {tip.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {tip.tips.map((tipText, tipIndex) => (
                        <li key={tipIndex} className="flex items-start gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-[#8B4513] rounded-full mt-2 flex-shrink-0" />
                          <span>{tipText}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Emergency Care */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8"
        >
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="text-red-800">Emergency Stain Removal</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-red-700 mb-2">Oil/Grease Stains</h4>
                  <p className="text-sm text-red-600">Blot immediately, apply cornstarch, let sit 10 minutes, then gently brush off.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-red-700 mb-2">Water-based Stains</h4>
                  <p className="text-sm text-red-600">Blot with clean cloth, work from outside in, avoid rubbing.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-red-700 mb-2">Makeup Stains</h4>
                  <p className="text-sm text-red-600">Use makeup remover on cotton swab, then treat as oil stain.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-red-700 mb-2">Food Stains</h4>
                  <p className="text-sm text-red-600">Scrape off excess, rinse with cold water, seek professional help immediately.</p>
                </div>
              </div>
              <div className="mt-4 p-3 bg-red-100 rounded-lg">
                <p className="text-sm text-red-800 font-medium">
                  ⚠️ For valuable or delicate items, always consult a professional cleaner immediately.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}