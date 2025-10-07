import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Crown, 
  Shield, 
  Lock, 
  User, 
  Eye, 
  EyeOff,
  AlertCircle,
  CheckCircle,
  Info
} from 'lucide-react';
import { authenticateAdmin, ADMIN_ACCESS_INSTRUCTIONS, AdminSession } from '../utils/adminAuth';

interface AdminLoginProps {
  onLogin: (session: AdminSession) => void;
}

export function AdminLogin({ onLogin }: AdminLoginProps) {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showInstructions, setShowInstructions] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const session = await authenticateAdmin(credentials.username, credentials.password);
      if (session) {
        onLogin(session);
      } else {
        setError('Invalid credentials. Please check your username and password.');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] via-[#FFFEF7] to-[#FBF8F3] flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #8B4513 0.5px, transparent 0.5px),
                           radial-gradient(circle at 75% 75%, #A0522D 0.5px, transparent 0.5px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="luxury-shadow border-[#8B4513]/20 backdrop-blur-sm bg-white/95">
          <CardHeader className="space-y-4 pb-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex items-center justify-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#8B4513] to-[#A0522D] rounded-full flex items-center justify-center mb-4">
                <Crown className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            
            <div className="text-center">
              <CardTitle className="text-2xl gradient-text flex items-center justify-center gap-2 mb-2">
                <Shield className="w-6 h-6 text-[#8B4513]" />
                Admin Portal
              </CardTitle>
              <p className="text-[#8B4513]/70">Trending Closet Management System</p>
              <Badge className="mt-2 bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white">
                Secure Access
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="rounded-lg"
              >
                <Alert className="border-red-200 bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-700">
                    {error}
                  </AlertDescription>
                </Alert>
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-[#8B4513] flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Username
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={credentials.username}
                  onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
                  className="border-[#8B4513]/20 focus:ring-[#8B4513] focus:border-[#8B4513]"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-[#8B4513] flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={credentials.password}
                    onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                    className="border-[#8B4513]/20 focus:ring-[#8B4513] focus:border-[#8B4513] pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-auto p-1 text-[#8B4513]/60 hover:text-[#8B4513]"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#8B4513] to-[#A0522D] text-white hover:from-[#A0522D] hover:to-[#8B4513] premium-btn"
              >
                {isLoading ? (
                  <motion.div
                    className="flex items-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <motion.div
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    Authenticating...
                  </motion.div>
                ) : (
                  <span className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Access Admin Panel
                  </span>
                )}
              </Button>
            </form>

            <div className="pt-4 border-t border-[#8B4513]/10">
              <Button
                variant="outline"
                onClick={() => setShowInstructions(!showInstructions)}
                className="w-full text-[#8B4513] border-[#8B4513]/20 hover:bg-[#8B4513]/5"
              >
                <Info className="w-4 h-4 mr-2" />
                {showInstructions ? 'Hide' : 'Show'} Access Instructions
              </Button>

              {showInstructions && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 p-4 bg-[#8B4513]/5 rounded-lg border border-[#8B4513]/10"
                >
                  <div className="space-y-3 text-sm text-[#8B4513]/80">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>Super Admin:</strong>
                        <br />Username: admin | Password: admin123
                        <br /><span className="text-xs text-[#8B4513]/60">Full access to all features</span>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>Manager:</strong>
                        <br />Username: manager | Password: manager123
                        <br /><span className="text-xs text-[#8B4513]/60">Limited access to products & orders</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-6 text-center"
        >
          <Alert className="border-[#8B4513]/20 bg-white/80 backdrop-blur-sm">
            <Shield className="h-4 w-4 text-[#8B4513]" />
            <AlertDescription className="text-[#8B4513]/70 text-sm">
              This admin portal is secured with role-based access control and session management.
              All actions are logged for security purposes.
            </AlertDescription>
          </Alert>
        </motion.div>
      </motion.div>
    </div>
  );
}