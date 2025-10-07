import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Camera, 
  RotateCcw, 
  Download, 
  Share2, 
  X, 
  Maximize2, 
  Minimize2,
  Settings,
  Palette,
  Sliders,
  Move3D,
  Zap,
  Sparkles,
  User,
  Heart,
  ShoppingBag
} from 'lucide-react';
import { Slider } from './ui/slider';
import { Product } from '../utils/productData';

interface VirtualTryOnModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onAddToCart?: (productId: string) => void;
  onWishlistToggle?: (productId: string) => void;
}

export function VirtualTryOnModal({ 
  isOpen, 
  onClose, 
  product, 
  onAddToCart, 
  onWishlistToggle 
}: VirtualTryOnModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [filters, setFilters] = useState({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0
  });
  const [virtualFitMode, setVirtualFitMode] = useState<'overlay' | 'side-by-side' | 'before-after'>('overlay');
  const [skinToneAdjustment, setSkinToneAdjustment] = useState(50);
  const [bodyMeasurements, setBodyMeasurements] = useState({
    height: 170,
    chest: 36,
    waist: 32,
    hips: 38
  });
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraPermissionGranted, setCameraPermissionGranted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isOpen]);

  const startCamera = async () => {
    try {
      setCameraError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        },
        audio: false
      });
      
      setStream(mediaStream);
      setCameraPermissionGranted(true);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setCameraPermissionGranted(false);
      
      if (error instanceof Error) {
        if (error.name === 'NotAllowedError') {
          setCameraError('Camera access was denied. Please allow camera permissions to use virtual try-on.');
        } else if (error.name === 'NotFoundError') {
          setCameraError('No camera found. Please connect a camera to use virtual try-on.');
        } else if (error.name === 'NotSupportedError') {
          setCameraError('Camera not supported in this browser. Please try a different browser.');
        } else {
          setCameraError('Unable to access camera. Please check your camera settings.');
        }
      } else {
        setCameraError('An unknown error occurred while accessing the camera.');
      }
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0);
        
        // Add virtual clothing overlay effect
        drawVirtualClothing(ctx, canvas.width, canvas.height);
        
        // Download the image
        const link = document.createElement('a');
        link.download = `virtual-tryOn-${product?.name || 'outfit'}.png`;
        link.href = canvas.toDataURL();
        link.click();
      }
    }
  };

  const drawVirtualClothing = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // Simulate virtual clothing overlay
    ctx.save();
    
    // Apply filters
    ctx.filter = `
      brightness(${filters.brightness}%) 
      contrast(${filters.contrast}%) 
      saturate(${filters.saturation}%) 
      blur(${filters.blur}px)
    `;
    
    // Draw virtual clothing overlay (simplified simulation)
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = `rgba(139, 69, 19, 0.3)`; // Product color overlay
    ctx.fillRect(width * 0.3, height * 0.2, width * 0.4, height * 0.6);
    
    // Add shimmer effect
    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.3)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    ctx.globalCompositeOperation = 'overlay';
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    ctx.restore();
  };

  const sharePhoto = async () => {
    if (canvasRef.current) {
      try {
        const canvas = canvasRef.current;
        canvas.toBlob(async (blob) => {
          if (blob && navigator.share) {
            const file = new File([blob], `virtual-tryOn-${product?.name}.png`, { type: 'image/png' });
            await navigator.share({
              title: `Virtual Try-On: ${product?.name}`,
              text: `Check out how I look in this ${product?.name} from Trending Closet!`,
              files: [file]
            });
          }
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    }
  };

  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`max-w-6xl h-[90vh] p-0 bg-black/95 text-white border-[#8B4513] ${isFullscreen ? 'max-w-full h-screen' : ''}`}>
        <DialogHeader className="p-6 pb-0">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl font-bold flex items-center gap-3">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Camera className="w-8 h-8 text-[#D2691E]" />
                </motion.div>
                Virtual Try-On: {product.name}
                <Badge className="bg-gradient-to-r from-[#8B4513] to-[#D2691E]">
                  <Sparkles className="w-4 h-4 mr-1" />
                  AI Powered
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-white/70 mt-2">
                Experience how {product.name} looks on you with our AI-powered virtual try-on technology. Use your camera to see the product in real-time.
              </DialogDescription>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                onClick={() => setShowSettings(!showSettings)}
                variant="outline"
                size="sm"
                className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white"
              >
                <Settings className="w-4 h-4" />
              </Button>
              
              <Button
                onClick={() => setIsFullscreen(!isFullscreen)}
                variant="outline"
                size="sm"
                className="border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </Button>
              
              <Button
                onClick={onClose}
                variant="outline"
                size="sm"
                className="border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 flex gap-4 p-6">
          {/* Main Camera View */}
          <div className="flex-1 relative bg-black rounded-lg overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-full"
            >
              {cameraError ? (
                <div className="flex items-center justify-center h-full bg-gray-900 text-white text-center p-8">
                  <div className="space-y-4">
                    <Camera className="w-16 h-16 mx-auto text-gray-500" />
                    <h3 className="text-xl font-semibold">Camera Access Required</h3>
                    <p className="text-gray-300 max-w-sm">{cameraError}</p>
                    <Button
                      onClick={startCamera}
                      className="bg-[#8B4513] hover:bg-[#A0522D] text-white"
                    >
                      Try Again
                    </Button>
                  </div>
                </div>
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover rounded-lg"
                  style={{
                    filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturation}%) blur(${filters.blur}px)`
                  }}
                />
              )}
              
              {/* Virtual Clothing Overlay - Only show if camera is working */}
              {cameraPermissionGranted && !cameraError && (
                <div className="absolute inset-0 pointer-events-none">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[#8B4513]/20 via-transparent to-[#D2691E]/20"
                  animate={{ opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                
                {/* AI Detection Indicators */}
                <motion.div
                  className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-2"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm">AI Detection Active</span>
                </motion.div>
                
                {/* Body Measurements Overlay */}
                <motion.div
                  className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="text-xs space-y-1">
                    <div>Height: {bodyMeasurements.height}cm</div>
                    <div>Chest: {bodyMeasurements.chest}"</div>
                    <div>Waist: {bodyMeasurements.waist}"</div>
                  </div>
                </motion.div>
                </div>
              )}
              
              {/* Control Buttons - Only show if camera is working */}
              {cameraPermissionGranted && !cameraError && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4">
                <motion.button
                  onClick={capturePhoto}
                  className="w-16 h-16 bg-[#D2691E] rounded-full flex items-center justify-center shadow-lg hover:bg-[#B8860B] transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Camera className="w-8 h-8 text-white" />
                </motion.button>
                
                <motion.button
                  onClick={() => setFilters({ brightness: 100, contrast: 100, saturation: 100, blur: 0 })}
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <RotateCcw className="w-6 h-6 text-white" />
                </motion.button>
                
                <motion.button
                  onClick={sharePhoto}
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Share2 className="w-6 h-6 text-white" />
                </motion.button>
              </div>
              )}
            </motion.div>

            {/* Hidden Canvas for Image Capture */}
            <canvas ref={canvasRef} className="hidden" />
          </div>

          {/* Settings Panel */}
          <AnimatePresence>
            {showSettings && (
              <motion.div
                initial={{ opacity: 0, x: 300, width: 0 }}
                animate={{ opacity: 1, x: 0, width: 320 }}
                exit={{ opacity: 0, x: 300, width: 0 }}
                className="bg-[#8B4513]/10 backdrop-blur-sm rounded-lg p-6 space-y-6 overflow-hidden"
              >
                <h3 className="text-lg font-semibold text-[#D2691E] flex items-center gap-2">
                  <Sliders className="w-5 h-5" />
                  Try-On Settings
                </h3>

                {/* Filters */}
                <div className="space-y-4">
                  <h4 className="font-medium text-[#8B4513]">Camera Filters</h4>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-white/80">Brightness</label>
                      <Slider
                        value={[filters.brightness]}
                        onValueChange={([value]) => setFilters(prev => ({ ...prev, brightness: value }))}
                        min={50}
                        max={150}
                        step={1}
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm text-white/80">Contrast</label>
                      <Slider
                        value={[filters.contrast]}
                        onValueChange={([value]) => setFilters(prev => ({ ...prev, contrast: value }))}
                        min={50}
                        max={150}
                        step={1}
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm text-white/80">Saturation</label>
                      <Slider
                        value={[filters.saturation]}
                        onValueChange={([value]) => setFilters(prev => ({ ...prev, saturation: value }))}
                        min={0}
                        max={200}
                        step={1}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Body Measurements */}
                <div className="space-y-4">
                  <h4 className="font-medium text-[#8B4513] flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Body Measurements
                  </h4>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-white/80">Height (cm)</label>
                      <Slider
                        value={[bodyMeasurements.height]}
                        onValueChange={([value]) => setBodyMeasurements(prev => ({ ...prev, height: value }))}
                        min={150}
                        max={200}
                        step={1}
                        className="mt-1"
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm text-white/80">Chest (inches)</label>
                      <Slider
                        value={[bodyMeasurements.chest]}
                        onValueChange={([value]) => setBodyMeasurements(prev => ({ ...prev, chest: value }))}
                        min={28}
                        max={50}
                        step={1}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <h4 className="font-medium text-[#8B4513]">Quick Actions</h4>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      onClick={() => onWishlistToggle?.(product.id)}
                      size="sm"
                      className="bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white"
                    >
                      <Heart className="w-4 h-4 mr-1" />
                      Save
                    </Button>
                    
                    <Button
                      onClick={() => onAddToCart?.(product.id)}
                      size="sm"
                      className="bg-[#8B4513] text-white hover:bg-[#A0522D]"
                    >
                      <ShoppingBag className="w-4 h-4 mr-1" />
                      Buy
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-6 pt-0 border-t border-[#8B4513]/20">
          <div className="flex items-center justify-between text-sm text-white/60">
            <div className="flex items-center gap-4">
              <span>AI-Powered Virtual Fitting</span>
              <Badge variant="outline" className="border-[#D2691E] text-[#D2691E]">
                <Zap className="w-3 h-3 mr-1" />
                Real-time Processing
              </Badge>
            </div>
            
            <div className="flex items-center gap-2">
              <span>Fit Score:</span>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-4 bg-[#D2691E] rounded-sm"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: i < 4 ? 1 : 0.5 }}
                    transition={{ delay: i * 0.1 }}
                  />
                ))}
                <span className="ml-2 text-[#D2691E] font-semibold">85%</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}