import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  MessageCircle, 
  Send, 
  Search, 
  Phone, 
  Video, 
  MoreVertical,
  Paperclip,
  Smile,
  Crown,
  Headphones,
  Bot,
  User,
  CheckCheck,
  Clock
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Textarea } from './ui/textarea';

interface MessagesPageProps {
  onBack: () => void;
}

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderType: 'user' | 'support' | 'ai';
  content: string;
  timestamp: string;
  isRead: boolean;
  type: 'text' | 'image' | 'order';
  orderDetails?: {
    orderId: string;
    productName: string;
    status: string;
  };
}

interface Conversation {
  id: string;
  participantName: string;
  participantType: 'support' | 'ai' | 'stylist';
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  isOnline: boolean;
  avatar: string;
  messages: Message[];
}

export function MessagesPage({ onBack }: MessagesPageProps) {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      participantName: 'AI Stylist',
      participantType: 'ai',
      lastMessage: 'I found some amazing ethnic wear recommendations for you!',
      timestamp: '2 min ago',
      unreadCount: 2,
      isOnline: true,
      avatar: 'AI',
      messages: [
        {
          id: 'm1',
          senderId: 'ai-stylist',
          senderName: 'AI Stylist',
          senderType: 'ai',
          content: 'Hello! I noticed you\'ve been browsing ethnic wear. Would you like some personalized recommendations?',
          timestamp: '2:30 PM',
          isRead: true,
          type: 'text'
        },
        {
          id: 'm2',
          senderId: 'user',
          senderName: 'You',
          senderType: 'user',
          content: 'Yes, I\'m looking for traditional sarees for a wedding.',
          timestamp: '2:32 PM',
          isRead: true,
          type: 'text'
        },
        {
          id: 'm3',
          senderId: 'ai-stylist',
          senderName: 'AI Stylist',
          senderType: 'ai',
          content: 'Perfect! Based on your preferences, I found some amazing ethnic wear recommendations for you!',
          timestamp: '2:35 PM',
          isRead: false,
          type: 'text'
        }
      ]
    },
    {
      id: '2',
      participantName: 'Customer Support',
      participantType: 'support',
      lastMessage: 'Your order has been processed and will be shipped within 24 hours.',
      timestamp: '1 hour ago',
      unreadCount: 0,
      isOnline: true,
      avatar: 'CS',
      messages: [
        {
          id: 'm4',
          senderId: 'user',
          senderName: 'You',
          senderType: 'user',
          content: 'Hi, I have a question about my recent order.',
          timestamp: '1:15 PM',
          isRead: true,
          type: 'text'
        },
        {
          id: 'm5',
          senderId: 'support',
          senderName: 'Customer Support',
          senderType: 'support',
          content: 'Hello! I\'d be happy to help. Could you please provide your order number?',
          timestamp: '1:16 PM',
          isRead: true,
          type: 'text'
        },
        {
          id: 'm6',
          senderId: 'user',
          senderName: 'You',
          senderType: 'user',
          content: 'Order #TC-2024-001',
          timestamp: '1:17 PM',
          isRead: true,
          type: 'text'
        },
        {
          id: 'm7',
          senderId: 'support',
          senderName: 'Customer Support',
          senderType: 'support',
          content: 'Thank you! Your order has been processed and will be shipped within 24 hours.',
          timestamp: '1:20 PM',
          isRead: true,
          type: 'text',
          orderDetails: {
            orderId: 'TC-2024-001',
            productName: 'Banarasi Silk Saree',
            status: 'Processing'
          }
        }
      ]
    },
    {
      id: '3',
      participantName: 'Personal Stylist',
      participantType: 'stylist',
      lastMessage: 'I\'ve curated a special collection for your upcoming events.',
      timestamp: '2 days ago',
      unreadCount: 1,
      isOnline: false,
      avatar: 'PS',
      messages: [
        {
          id: 'm8',
          senderId: 'stylist',
          senderName: 'Personal Stylist',
          senderType: 'support',
          content: 'Hi! I hope you\'re doing well. I\'ve curated a special collection for your upcoming events.',
          timestamp: 'Monday 3:00 PM',
          isRead: false,
          type: 'text'
        }
      ]
    }
  ]);

  const [activeConversation, setActiveConversation] = useState<string>('1');
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const currentConversation = conversations.find(c => c.id === activeConversation);
  const filteredConversations = conversations.filter(c => 
    c.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sendMessage = () => {
    if (!newMessage.trim() || !currentConversation) return;

    const message: Message = {
      id: `m${Date.now()}`,
      senderId: 'user',
      senderName: 'You',
      senderType: 'user',
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: true,
      type: 'text'
    };

    setConversations(prev => 
      prev.map(conv => 
        conv.id === activeConversation 
          ? { 
              ...conv, 
              messages: [...conv.messages, message],
              lastMessage: newMessage,
              timestamp: 'Just now'
            }
          : conv
      )
    );

    setNewMessage('');

    // Simulate response after 2 seconds
    setTimeout(() => {
      const response: Message = {
        id: `m${Date.now() + 1}`,
        senderId: currentConversation.participantType,
        senderName: currentConversation.participantName,
        senderType: currentConversation.participantType === 'ai' ? 'ai' : 'support',
        content: getAutoResponse(newMessage, currentConversation.participantType),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isRead: false,
        type: 'text'
      };

      setConversations(prev => 
        prev.map(conv => 
          conv.id === activeConversation 
            ? { 
                ...conv, 
                messages: [...conv.messages, response],
                lastMessage: response.content,
                timestamp: 'Just now',
                unreadCount: conv.unreadCount + 1
              }
            : conv
        )
      );
    }, 2000);
  };

  const getAutoResponse = (userMessage: string, participantType: string): string => {
    const message = userMessage.toLowerCase();
    
    if (participantType === 'ai') {
      if (message.includes('saree') || message.includes('ethnic')) {
        return 'I recommend our Banarasi Silk collection! They feature intricate gold work and are perfect for weddings. Would you like to see some options?';
      }
      if (message.includes('lehenga')) {
        return 'Our Royal Heritage lehenga collection would be perfect for you! Each piece is handcrafted with traditional techniques.';
      }
      return 'I understand your preferences! Let me curate some personalized recommendations based on your style and occasion.';
    }
    
    if (participantType === 'support') {
      if (message.includes('order') || message.includes('track')) {
        return 'I\'ve checked your order status. Your items are being carefully prepared by our artisans and will be shipped soon.';
      }
      if (message.includes('return') || message.includes('exchange')) {
        return 'Our return policy allows hassle-free returns within 30 days. Would you like me to initiate the return process?';
      }
      return 'Thank you for your message! I\'m here to help with any questions about your orders or our products.';
    }
    
    return 'Thank you for your message! I\'ll get back to you soon with personalized recommendations.';
  };

  const markAsRead = (conversationId: string) => {
    setConversations(prev => 
      prev.map(conv => 
        conv.id === conversationId 
          ? { 
              ...conv, 
              unreadCount: 0,
              messages: conv.messages.map(msg => ({ ...msg, isRead: true }))
            }
          : conv
      )
    );
  };

  const getParticipantIcon = (type: string) => {
    switch (type) {
      case 'ai': return <Bot className="w-4 h-4" />;
      case 'support': return <Headphones className="w-4 h-4" />;
      case 'stylist': return <Crown className="w-4 h-4" />;
      default: return <User className="w-4 h-4" />;
    }
  };

  const getSenderIcon = (senderType: string) => {
    switch (senderType) {
      case 'ai': return <Bot className="w-3 h-3 text-purple-600" />;
      case 'support': return <Headphones className="w-3 h-3 text-blue-600" />;
      default: return <User className="w-3 h-3 text-[#8B4513]" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FBF8F3] to-[#FFFEF7] flex">
      {/* Left Sidebar - Conversations List */}
      <div className="w-80 bg-white/80 backdrop-blur-md border-r border-[#8B4513]/10 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-[#8B4513]/10">
          <div className="flex items-center gap-3 mb-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBack}
              className="w-8 h-8 rounded-full bg-[#8B4513]/10 hover:bg-[#8B4513]/20 flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#8B4513]" />
            </motion.button>
            
            <div>
              <h1 className="text-xl font-bold text-[#8B4513]">Messages</h1>
              <p className="text-xs text-gray-600">{conversations.length} conversations</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-50 border-gray-200 focus:border-[#8B4513] focus:ring-[#8B4513]/20"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conversation, index) => (
            <motion.div
              key={conversation.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => {
                setActiveConversation(conversation.id);
                markAsRead(conversation.id);
              }}
              className={`p-4 border-b border-gray-100 cursor-pointer transition-all duration-200 hover:bg-[#8B4513]/5 ${
                activeConversation === conversation.id ? 'bg-[#8B4513]/10 border-r-2 border-r-[#8B4513]' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className={`
                      ${conversation.participantType === 'ai' ? 'bg-purple-100 text-purple-600' : ''}
                      ${conversation.participantType === 'support' ? 'bg-blue-100 text-blue-600' : ''}
                      ${conversation.participantType === 'stylist' ? 'bg-yellow-100 text-yellow-600' : ''}
                    `}>
                      {conversation.avatar}
                    </AvatarFallback>
                  </Avatar>
                  {conversation.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {conversation.participantName}
                      </h3>
                      {getParticipantIcon(conversation.participantType)}
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-500">
                        {conversation.timestamp}
                      </span>
                      {conversation.unreadCount > 0 && (
                        <Badge variant="secondary" className="bg-[#8B4513] text-white text-xs">
                          {conversation.unreadCount}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 truncate">
                    {conversation.lastMessage}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Side - Chat Area */}
      <div className="flex-1 flex flex-col">
        {currentConversation ? (
          <>
            {/* Chat Header */}
            <div className="bg-white/80 backdrop-blur-md border-b border-[#8B4513]/10 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className={`
                      ${currentConversation.participantType === 'ai' ? 'bg-purple-100 text-purple-600' : ''}
                      ${currentConversation.participantType === 'support' ? 'bg-blue-100 text-blue-600' : ''}
                      ${currentConversation.participantType === 'stylist' ? 'bg-yellow-100 text-yellow-600' : ''}
                    `}>
                      {currentConversation.avatar}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold text-gray-900">
                        {currentConversation.participantName}
                      </h2>
                      {getParticipantIcon(currentConversation.participantType)}
                    </div>
                    <p className="text-sm text-gray-500">
                      {currentConversation.isOnline ? 'Online' : 'Last seen recently'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="text-gray-600">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-gray-600">
                    <Video className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-gray-600">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <AnimatePresence>
                {currentConversation.messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex ${message.senderType === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md ${message.senderType === 'user' ? 'order-2' : 'order-1'}`}>
                      {message.senderType !== 'user' && (
                        <div className="flex items-center gap-2 mb-1">
                          {getSenderIcon(message.senderType)}
                          <span className="text-xs text-gray-600 font-medium">
                            {message.senderName}
                          </span>
                        </div>
                      )}
                      
                      <div className={`rounded-2xl px-4 py-2 ${
                        message.senderType === 'user'
                          ? 'bg-[#8B4513] text-white'
                          : 'bg-white border border-gray-200'
                      }`}>
                        <p className="text-sm leading-relaxed">
                          {message.content}
                        </p>
                        
                        {message.orderDetails && (
                          <Card className="mt-2 bg-gray-50">
                            <CardContent className="p-3">
                              <div className="text-xs space-y-1">
                                <p><strong>Order:</strong> {message.orderDetails.orderId}</p>
                                <p><strong>Product:</strong> {message.orderDetails.productName}</p>
                                <p><strong>Status:</strong> {message.orderDetails.status}</p>
                              </div>
                            </CardContent>
                          </Card>
                        )}
                      </div>
                      
                      <div className={`flex items-center gap-1 mt-1 text-xs text-gray-500 ${
                        message.senderType === 'user' ? 'justify-end' : 'justify-start'
                      }`}>
                        <span>{message.timestamp}</span>
                        {message.senderType === 'user' && (
                          message.isRead ? (
                            <CheckCheck className="w-3 h-3 text-blue-500" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Message Input */}
            <div className="bg-white/80 backdrop-blur-md border-t border-[#8B4513]/10 p-4">
              <div className="flex items-end gap-3">
                <Button variant="ghost" size="sm" className="text-gray-500">
                  <Paperclip className="w-4 h-4" />
                </Button>
                
                <div className="flex-1">
                  <Textarea
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                    className="min-h-[40px] max-h-32 resize-none border-gray-200 focus:border-[#8B4513] focus:ring-[#8B4513]/20"
                    rows={1}
                  />
                </div>

                <Button variant="ghost" size="sm" className="text-gray-500">
                  <Smile className="w-4 h-4" />
                </Button>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    onClick={sendMessage}
                    disabled={!newMessage.trim()}
                    className="bg-[#8B4513] hover:bg-[#A0522D] text-white rounded-full w-10 h-10 p-0"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </motion.div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-600 mb-2">
                Select a conversation
              </h3>
              <p className="text-gray-500">
                Choose a conversation from the sidebar to start chatting
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}