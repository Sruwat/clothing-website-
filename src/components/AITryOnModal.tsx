import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Upload, 
  Sparkles, 
  User, 
  Camera, 
  Zap, 
  RotateCcw,
  Download,
  Share2
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AITryOnModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: Array<{
    id: string;
    name: string;
    image: string;
    price: number;
  }>;
}

export function AITryOnModal({ isOpen, onClose, cartItems }: AITryOnModalProps) {
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const [selectedOutfit, setSelectedOutfit] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const avatarOptions = [
    {
      id: 'avatar1',
      name: 'Model A',
      image: 'https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNzU4NTQyMzQzfDA&ixlib=rb-4.1.0&q=80&w=400'
    },
    {
      id: 'avatar2',
      name: 'Model B',
      image: 'https://images.unsplash.com/photo-1503160865267-af4660ce7bf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNzU4NTQyMzQzfDA&ixlib=rb-4.1.0&q=80&w=400'
    }
  ];

  const handleTryOn = async () => {
    if (!selectedAvatar || !selectedOutfit) return;
    
    setIsProcessing(true);
    setCurrentStep(2);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    setCurrentStep(3);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-serif text-[#4B1E1E]">
            <Sparkles className="h-6 w-6 text-[#d4af37]" />
            AI Virtual Try-On Closet
          </DialogTitle>
          <DialogDescription>
            Experience AI-powered virtual try-on technology. Upload your photo and see how products look on you.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="try-on" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="try-on">Try-On Experience</TabsTrigger>
            <TabsTrigger value="api-info">API Integration</TabsTrigger>
          </TabsList>

          <TabsContent value="try-on" className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center justify-center space-x-4 py-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                      currentStep >= step
                        ? 'bg-[#d4af37] text-[#4B1E1E]'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {step}
                  </div>
                  {step < 3 && (
                    <div
                      className={`w-12 h-0.5 mx-2 transition-colors ${
                        currentStep > step ? 'bg-[#d4af37]' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Left Panel - Avatar Selection */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-[#4B1E1E]">
                  Step 1: Choose Avatar or Upload Photo
                </h3>

                {/* Upload Photo */}
                <Card className="border-2 border-dashed border-[#d4af37]/30 hover:border-[#d4af37] transition-colors cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <Upload className="h-8 w-8 text-[#d4af37] mx-auto mb-3" />
                    <p className="font-medium text-[#4B1E1E] mb-1">Upload Your Photo</p>
                    <p className="text-sm text-gray-600">
                      Drag & drop or click to select
                    </p>
                  </CardContent>
                </Card>

                {/* Preset Avatars */}
                <div>
                  <p className="text-sm text-gray-600 mb-3">Or choose a preset avatar:</p>
                  <div className="grid grid-cols-2 gap-3">
                    {avatarOptions.map((avatar) => (
                      <motion.div
                        key={avatar.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedAvatar(avatar.id)}
                        className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-colors ${
                          selectedAvatar === avatar.id
                            ? 'border-[#d4af37] shadow-lg'
                            : 'border-gray-200 hover:border-[#d4af37]/50'
                        }`}
                      >
                        <ImageWithFallback
                          src={avatar.image}
                          alt={avatar.name}
                          className="w-full h-32 object-cover"
                        />
                        <div className="p-2 text-center">
                          <p className="text-sm font-medium text-[#4B1E1E]">
                            {avatar.name}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Panel - Outfit Selection */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-[#4B1E1E]">
                  Step 2: Select Cart Items to Try On
                </h3>

                {cartItems.length === 0 ? (
                  <Card>
                    <CardContent className="p-6 text-center">
                      <p className="text-gray-600 mb-4">No items in cart</p>
                      <Button
                        variant="outline"
                        className="border-[#d4af37] text-[#d4af37]"
                        onClick={onClose}
                      >
                        Continue Shopping
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                    {cartItems.map((item) => (
                      <motion.div
                        key={item.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedOutfit(item.id)}
                        className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-colors ${
                          selectedOutfit === item.id
                            ? 'border-[#d4af37] shadow-lg'
                            : 'border-gray-200 hover:border-[#d4af37]/50'
                        }`}
                      >
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-24 object-cover"
                        />
                        <div className="p-2">
                          <p className="text-xs font-medium text-[#4B1E1E] line-clamp-1">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#d4af37]">
                            ₹{item.price.toLocaleString()}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Try-On Button */}
            <div className="flex justify-center">
              <Button
                size="lg"
                disabled={!selectedAvatar || !selectedOutfit || isProcessing}
                onClick={handleTryOn}
                className="bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E] font-medium px-8"
              >
                {isProcessing ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="mr-2"
                    >
                      <Zap className="h-4 w-4" />
                    </motion.div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 mr-2" />
                    Try On Outfit
                  </>
                )}
              </Button>
            </div>

            {/* Results */}
            <AnimatePresence>
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-medium text-[#4B1E1E] text-center">
                    Try-On Results
                  </h3>

                  <Card>
                    <CardContent className="p-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-2">Before</p>
                          <div className="bg-gray-100 rounded-lg h-48 flex items-center justify-center">
                            <User className="h-12 w-12 text-gray-400" />
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-2">After (AI Try-On)</p>
                          <div className="bg-gradient-to-br from-[#d4af37]/10 to-[#4B1E1E]/10 rounded-lg h-48 flex items-center justify-center">
                            <motion.div
                              animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 5, -5, 0],
                              }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              <Sparkles className="h-12 w-12 text-[#d4af37]" />
                            </motion.div>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-center gap-4 mt-6">
                        <Button variant="outline" size="sm">
                          <RotateCcw className="h-4 w-4 mr-2" />
                          Try Again
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share2 className="h-4 w-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </TabsContent>

          <TabsContent value="api-info" className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-medium text-[#4B1E1E] mb-4">
                  API Integration Details
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-[#4B1E1E] mb-2">Endpoint</h4>
                    <code className="block bg-gray-100 p-3 rounded text-sm">
                      POST /api/ai-tryon
                    </code>
                  </div>

                  <div>
                    <h4 className="font-medium text-[#4B1E1E] mb-2">Request Body</h4>
                    <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
{`{
  "avatar_image": "base64_string_or_url",
  "product_id": "string",
  "options": {
    "size": "M",
    "color": "Maroon"
  }
}`}
                    </pre>
                  </div>

                  <div>
                    <h4 className="font-medium text-[#4B1E1E] mb-2">Response</h4>
                    <pre className="bg-gray-100 p-3 rounded text-sm overflow-x-auto">
{`{
  "success": true,
  "result_image": "base64_string_or_url",
  "processing_time": "2.3s",
  "confidence_score": 0.94
}`}
                    </pre>
                  </div>

                  <div>
                    <h4 className="font-medium text-[#4B1E1E] mb-2">Features</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                      <li>Real-time outfit visualization</li>
                      <li>Multiple avatar support</li>
                      <li>Size and color variations</li>
                      <li>High-quality rendering</li>
                      <li>Batch processing for multiple items</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}