import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { 
  MessageCircle, 
  X, 
  Send, 
  Sparkles, 
  Bot,
  User,
  ShoppingBag,
  Search,
  Heart,
  Package,
  HelpCircle,
  Lightbulb
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  suggestions?: string[];
  productRecommendations?: Array<{
    id: string;
    name: string;
    price: number;
    image: string;
  }>;
}

interface AIChatAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onProductClick?: (productId: string) => void;
}

export function AIChatAssistant({ isOpen, onClose, onProductClick }: AIChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: "Hello! I'm Aisha, your AI fashion assistant. I can help you find the perfect outfit, track orders, or answer any questions about our products. What would you like to know?",
      timestamp: new Date(),
      suggestions: [
        "Show me trending sarees",
        "What size should I choose?",
        "Track my order",
        "Style recommendations for wedding"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    { icon: Search, label: 'Find Products', action: 'search' },
    { icon: Package, label: 'Track Order', action: 'track' },
    { icon: Heart, label: 'Style Guide', action: 'style' },
    { icon: HelpCircle, label: 'Size Help', action: 'size' }
  ];

  const sampleProducts = [
    {
      id: 'saree-1',
      name: 'Royal Silk Saree',
      price: 12999,
      image: 'https://images.unsplash.com/photo-1697657898337-3a9a143f4135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzaWxrJTIwc2FyZWUlMjBlbGVnYW50JTIwZ29sZHxlbnwxfHx8fDE3NTg1NDIzMjl8MA&ixlib=rb-4.1.0&q=80&w=200'
    },
    {
      id: 'jewelry-1',
      name: 'Traditional Necklace Set',
      price: 8999,
      image: 'https://images.unsplash.com/photo-1756483560049-e7b2208f99a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBldGhuaWMlMjBqZXdlbHJ5JTIwbmVja2xhY2V8ZW58MXx8fHwxNzU4NTQzMzUyfDA&ixlib=rb-4.1.0&q=80&w=200'
    }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const generateBotResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    
    let response = {
      id: Date.now().toString(),
      type: 'bot' as const,
      content: '',
      timestamp: new Date(),
      suggestions: [] as string[],
      productRecommendations: [] as any[]
    };

    if (lowerMessage.includes('saree') || lowerMessage.includes('trending')) {
      response.content = "I'd love to help you find the perfect saree! Based on current trends, silk sarees with golden borders are very popular for weddings. Here are some beautiful options:";
      response.productRecommendations = sampleProducts;
      response.suggestions = [
        "Show me more silk sarees",
        "What occasions are these for?",
        "Help me choose colors",
        "Size guide for sarees"
      ];
    } else if (lowerMessage.includes('size') || lowerMessage.includes('fit')) {
      response.content = "I can help you find the perfect size! For the best fit, I recommend checking our size guide. If you've added measurements to your profile, I can provide personalized size recommendations with 94% accuracy.";
      response.suggestions = [
        "Add my measurements",
        "View size chart",
        "Get AI size prediction",
        "Exchange policy"
      ];
    } else if (lowerMessage.includes('track') || lowerMessage.includes('order')) {
      response.content = "I can help you track your order! Please provide your order number, or I can look up recent orders from your account. Your most recent order #ORDER123 is currently being processed and will ship within 24 hours.";
      response.suggestions = [
        "View all my orders",
        "Update delivery address",
        "Estimate delivery time",
        "Contact support"
      ];
    } else if (lowerMessage.includes('wedding') || lowerMessage.includes('style')) {
      response.content = "For wedding occasions, I recommend rich colors like maroon, royal blue, or deep green. Heavy silk sarees with zari work pair beautifully with traditional gold jewelry. Would you like me to create a complete look for you?";
      response.suggestions = [
        "Create complete wedding look",
        "Show bridal collection",
        "Jewelry recommendations",
        "Color matching guide"
      ];
    } else if (lowerMessage.includes('price') || lowerMessage.includes('budget')) {
      response.content = "I understand budget is important! Our collection ranges from ₹1,999 for everyday wear to ₹50,000+ for premium bridal pieces. What's your budget range? I can filter products accordingly.";
      response.suggestions = [
        "Under ₹5,000",
        "₹5,000 - ₹15,000", 
        "₹15,000 - ₹30,000",
        "Premium collection"
      ];
    } else {
      response.content = "I'm here to help! I can assist with product recommendations, size guidance, order tracking, styling advice, and any questions about our collection. What would you like to know more about?";
      response.suggestions = [
        "Browse by category",
        "Get style recommendations",
        "Size and fit help",
        "Order assistance"
      ];
    }

    return response;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI typing delay
    setTimeout(() => {
      const botResponse = generateBotResponse(inputValue);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    handleSendMessage();
  };

  const handleQuickAction = (action: string) => {
    const actionMessages: Record<string, string> = {
      search: "Help me find products",
      track: "Track my order",
      style: "Give me style recommendations",
      size: "Help me with sizing"
    };
    
    setInputValue(actionMessages[action] || "Help me");
    handleSendMessage();
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="fixed bottom-6 right-6 z-50 w-96 h-[600px] shadow-2xl"
    >
      <Card className="h-full flex flex-col bg-white border-[#d4af37]/20">
        {/* Header */}
        <CardHeader className="bg-gradient-to-r from-[#4B1E1E] to-[#d4af37] text-white p-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-[#d4af37] text-[#4B1E1E]">
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-sm">Aisha - AI Assistant</CardTitle>
                <div className="text-xs text-white/80 flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                  Online & Ready to Help
                </div>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-white hover:bg-white/20 h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        {/* Quick Actions */}
        <div className="p-3 border-b border-gray-100">
          <div className="grid grid-cols-4 gap-2">
            {quickActions.map((action) => (
              <Button
                key={action.action}
                variant="ghost"
                size="sm"
                onClick={() => handleQuickAction(action.action)}
                className="flex flex-col gap-1 h-auto py-2 text-xs hover:bg-[#d4af37]/10"
              >
                <action.icon className="h-4 w-4 text-[#d4af37]" />
                <span className="text-[10px] text-gray-600">{action.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.type === 'bot' && (
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback className="bg-[#d4af37] text-[#4B1E1E]">
                    <Bot className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}
              
              <div className={`max-w-[75%] ${message.type === 'user' ? 'order-1' : ''}`}>
                <div
                  className={`p-3 rounded-lg text-sm ${
                    message.type === 'user'
                      ? 'bg-[#d4af37] text-[#4B1E1E] ml-auto'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {message.content}
                </div>

                {/* Product Recommendations */}
                {message.productRecommendations && message.productRecommendations.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {message.productRecommendations.map((product) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white border border-gray-200 rounded-lg p-3 cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => onProductClick?.(product.id)}
                      >
                        <div className="flex items-center gap-3">
                          <ImageWithFallback
                            src={product.image}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded"
                          />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-[#4B1E1E] line-clamp-1">
                              {product.name}
                            </p>
                            <p className="text-sm text-[#d4af37] font-medium">
                              ₹{product.price.toLocaleString()}
                            </p>
                          </div>
                          <ShoppingBag className="h-4 w-4 text-[#d4af37]" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Suggestions */}
                {message.suggestions && message.suggestions.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {message.suggestions.map((suggestion, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="text-xs border-[#d4af37]/30 text-[#d4af37] hover:bg-[#d4af37]/10 h-7"
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                )}
                
                <p className="text-xs text-gray-500 mt-1">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>

              {message.type === 'user' && (
                <Avatar className="w-8 h-8 flex-shrink-0 order-2">
                  <AvatarFallback className="bg-[#4B1E1E] text-white">
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
              )}
            </motion.div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-[#d4af37] text-[#4B1E1E]">
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              <div className="bg-gray-100 p-3 rounded-lg">
                <div className="flex gap-1">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                    className="w-2 h-2 bg-gray-400 rounded-full"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                    className="w-2 h-2 bg-gray-400 rounded-full"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                    className="w-2 h-2 bg-gray-400 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </CardContent>

        {/* Input */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything..."
              className="flex-1 border-[#d4af37]/30 focus:ring-[#d4af37]/20"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isTyping}
              className="bg-[#d4af37] hover:bg-[#d4af37]/90 text-[#4B1E1E]"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex items-center gap-2 mt-2">
            <Lightbulb className="h-3 w-3 text-[#d4af37]" />
            <p className="text-xs text-gray-500">
              Powered by AI • Ask about products, orders, styling & more
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}