import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Ruler, User, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

interface SizeGuidePageProps {
  onBack: () => void;
}

export function SizeGuidePage({ onBack }: SizeGuidePageProps) {
  const womenSizes = [
    { size: 'XS', bust: '32-34', waist: '24-26', hip: '34-36', length: '36-38' },
    { size: 'S', bust: '34-36', waist: '26-28', hip: '36-38', length: '38-40' },
    { size: 'M', bust: '36-38', waist: '28-30', hip: '38-40', length: '40-42' },
    { size: 'L', bust: '38-40', waist: '30-32', hip: '40-42', length: '42-44' },
    { size: 'XL', bust: '40-42', waist: '32-34', hip: '42-44', length: '44-46' },
    { size: 'XXL', bust: '42-44', waist: '34-36', hip: '44-46', length: '46-48' },
  ];

  const menSizes = [
    { size: 'S', chest: '36-38', waist: '28-30', collar: '14-14.5', sleeve: '32-33' },
    { size: 'M', chest: '38-40', waist: '30-32', collar: '15-15.5', sleeve: '33-34' },
    { size: 'L', chest: '40-42', waist: '32-34', collar: '16-16.5', sleeve: '34-35' },
    { size: 'XL', chest: '42-44', waist: '34-36', collar: '17-17.5', sleeve: '35-36' },
    { size: 'XXL', chest: '44-46', waist: '36-38', collar: '18-18.5', sleeve: '36-37' },
  ];

  const footwearSizes = [
    { uk: '3', us: '4', eu: '36', cm: '22.5' },
    { uk: '4', us: '5', eu: '37', cm: '23.0' },
    { uk: '5', us: '6', eu: '38', cm: '23.5' },
    { uk: '6', us: '7', eu: '39', cm: '24.0' },
    { uk: '7', us: '8', eu: '40', cm: '24.5' },
    { uk: '8', us: '9', eu: '41', cm: '25.0' },
    { uk: '9', us: '10', eu: '42', cm: '25.5' },
    { uk: '10', us: '11', eu: '43', cm: '26.0' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] to-[#FFFEF7] py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center mb-8"
        >
          <Button
            variant="ghost"
            onClick={onBack}
            className="mr-4 text-[#8B4513] hover:text-[#A0522D]"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-[#8B4513] mb-2">Size Guide</h1>
            <p className="text-gray-600">Find your perfect fit with our comprehensive size guide</p>
          </div>
        </motion.div>

        {/* How to Measure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-[#8B4513]">
                <Ruler className="w-5 h-5 mr-2" />
                How to Measure
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">For Women's Clothing:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li><strong>Bust:</strong> Measure around the fullest part of your chest</li>
                    <li><strong>Waist:</strong> Measure around the narrowest part of your waist</li>
                    <li><strong>Hip:</strong> Measure around the fullest part of your hips</li>
                    <li><strong>Length:</strong> Measure from shoulder to desired length</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">For Men's Clothing:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li><strong>Chest:</strong> Measure around the fullest part of your chest</li>
                    <li><strong>Waist:</strong> Measure around your natural waistline</li>
                    <li><strong>Collar:</strong> Measure around your neck base</li>
                    <li><strong>Sleeve:</strong> Measure from shoulder to wrist</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Size Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="women" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-white border border-gray-200">
              <TabsTrigger value="women" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
                Women's Sizes
              </TabsTrigger>
              <TabsTrigger value="men" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
                Men's Sizes
              </TabsTrigger>
              <TabsTrigger value="footwear" className="data-[state=active]:bg-[#8B4513] data-[state=active]:text-white">
                Footwear
              </TabsTrigger>
            </TabsList>

            <TabsContent value="women">
              <Card>
                <CardHeader>
                  <CardTitle>Women's Clothing Size Chart</CardTitle>
                  <p className="text-sm text-gray-600">All measurements are in inches</p>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Size</TableHead>
                          <TableHead>Bust (inches)</TableHead>
                          <TableHead>Waist (inches)</TableHead>
                          <TableHead>Hip (inches)</TableHead>
                          <TableHead>Length (inches)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {womenSizes.map((size) => (
                          <TableRow key={size.size}>
                            <TableCell className="font-medium">{size.size}</TableCell>
                            <TableCell>{size.bust}</TableCell>
                            <TableCell>{size.waist}</TableCell>
                            <TableCell>{size.hip}</TableCell>
                            <TableCell>{size.length}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="men">
              <Card>
                <CardHeader>
                  <CardTitle>Men's Clothing Size Chart</CardTitle>
                  <p className="text-sm text-gray-600">All measurements are in inches</p>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Size</TableHead>
                          <TableHead>Chest (inches)</TableHead>
                          <TableHead>Waist (inches)</TableHead>
                          <TableHead>Collar (inches)</TableHead>
                          <TableHead>Sleeve (inches)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {menSizes.map((size) => (
                          <TableRow key={size.size}>
                            <TableCell className="font-medium">{size.size}</TableCell>
                            <TableCell>{size.chest}</TableCell>
                            <TableCell>{size.waist}</TableCell>
                            <TableCell>{size.collar}</TableCell>
                            <TableCell>{size.sleeve}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="footwear">
              <Card>
                <CardHeader>
                  <CardTitle>Footwear Size Chart</CardTitle>
                  <p className="text-sm text-gray-600">International size conversions</p>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>UK Size</TableHead>
                          <TableHead>US Size</TableHead>
                          <TableHead>EU Size</TableHead>
                          <TableHead>Length (cm)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {footwearSizes.map((size, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{size.uk}</TableCell>
                            <TableCell>{size.us}</TableCell>
                            <TableCell>{size.eu}</TableCell>
                            <TableCell>{size.cm}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Fitting Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-[#8B4513]">
                <User className="w-5 h-5 mr-2" />
                Fitting Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Perfect Fit Guidelines:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Measure yourself wearing the undergarments you plan to wear with the outfit</li>
                    <li>• Take measurements over form-fitting clothing for accuracy</li>
                    <li>• When in doubt between sizes, choose the larger size</li>
                    <li>• Consider the fabric - some materials have stretch while others don't</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Special Considerations:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Ethnic wear: Often has a looser fit compared to western clothing</li>
                    <li>• Formal wear: Should have a tailored fit for best appearance</li>
                    <li>• Footwear: Consider if you'll wear socks or stockings</li>
                    <li>• Seasonal items: Account for layering underneath</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact for Help */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <Card className="bg-gradient-to-r from-[#8B4513]/5 to-[#D2691E]/5 border-[#8B4513]/20">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-[#8B4513] mb-2">Need Help with Sizing?</h3>
              <p className="text-gray-600 mb-4">
                Our styling experts are here to help you find the perfect fit. Contact us for personalized assistance.
              </p>
              <Button className="bg-[#8B4513] hover:bg-[#A0522D] text-white">
                Contact Size Expert
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}