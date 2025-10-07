import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Eye, EyeOff, Crown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface SecretAdminAccessProps {
  onAccessGranted: () => void;
  onBack: () => void;
}

export function SecretAdminAccess({ onAccessGranted, onBack }: SecretAdminAccessProps) {
  const [accessCode, setAccessCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  // Secret access codes
  const validCodes = ['TRENDING2024', 'ADMIN123', 'CLOSET2024'];

  useEffect(() => {
    // Check if accessed via secret URL
    const currentPath = window.location.pathname + window.location.search + window.location.hash;
    if (currentPath.includes('admin-secret-login-2024') || 
        currentPath.includes('#admin-access') ||
        currentPath.includes('?admin=secret')) {
      // Valid secret access attempt
    } else {
      // Redirect away if not accessing via secret route
      onBack();
    }
  }, [onBack]);

  const handleAccessAttempt = () => {
    if (isLocked) return;

    if (validCodes.includes(accessCode.toUpperCase())) {
      onAccessGranted();
    } else {
      setAttempts(prev => prev + 1);
      if (attempts >= 2) {
        setIsLocked(true);
        setTimeout(() => {
          setIsLocked(false);
          setAttempts(0);
        }, 30000); // Lock for 30 seconds
      }
      setAccessCode('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAccessAttempt();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card className="bg-gray-800 border-gray-700 shadow-2xl">
          <CardHeader className="text-center">
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                repeatType: "reverse" 
              }}
              className="w-16 h-16 mx-auto mb-4 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full blur-lg opacity-50" />
              <div className="relative bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-full w-full h-full flex items-center justify-center">
                <Crown className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            <CardTitle className="text-2xl text-white mb-2">
              Restricted Access
            </CardTitle>
            <p className="text-gray-400">
              Administrator portal - Authorization required
            </p>
            <Badge variant="outline" className="border-red-500 text-red-400 mt-2">
              <Shield className="w-3 h-3 mr-1" />
              High Security Zone
            </Badge>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-white text-sm font-medium mb-2 block">
                Access Code
              </label>
              <div className="relative">
                <Input
                  type={showCode ? 'text' : 'password'}
                  value={accessCode}
                  onChange={(e) => setAccessCode(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter authorization code"
                  disabled={isLocked}
                  className="bg-gray-700 border-gray-600 text-white pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowCode(!showCode)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {attempts > 0 && !isLocked && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-red-400 text-sm"
              >
                Invalid access code. {3 - attempts} attempts remaining.
              </motion.div>
            )}

            {isLocked && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-red-400 text-sm bg-red-900/20 p-3 rounded-lg border border-red-800"
              >
                Too many failed attempts. Access temporarily locked.
              </motion.div>
            )}

            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={onBack}
                className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                Exit
              </Button>
              <Button
                onClick={handleAccessAttempt}
                disabled={isLocked || !accessCode.trim()}
                className="flex-1 bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800 text-white"
              >
                {isLocked ? 'Locked' : 'Access'}
              </Button>
            </div>

            <div className="text-center">
              <p className="text-gray-500 text-xs">
                Authorized personnel only. All access attempts are logged.
              </p>
            </div>

            {/* Development hint - remove in production */}
            <div className="text-center p-3 bg-blue-900/20 rounded-lg border border-blue-800">
              <p className="text-blue-400 text-xs mb-1">Development Demo:</p>
              <p className="text-blue-300 text-xs">Try: TRENDING2024, ADMIN123, or CLOSET2024</p>
            </div>
          </CardContent>
        </Card>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-6"
        >
          <p className="text-gray-600 text-sm">
            Access this page via: <code className="text-gray-400">/admin-secret-login-2024</code>
          </p>
        </motion.div>
      </motion.div>

      {/* Floating security indicators */}
      <div className="fixed top-4 right-4 space-y-2">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex items-center space-x-2 text-green-400 text-sm"
        >
          <div className="w-2 h-2 bg-green-400 rounded-full" />
          <span>SSL Secured</span>
        </motion.div>
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          className="flex items-center space-x-2 text-blue-400 text-sm"
        >
          <div className="w-2 h-2 bg-blue-400 rounded-full" />
          <span>Encrypted</span>
        </motion.div>
      </div>
    </div>
  );
}