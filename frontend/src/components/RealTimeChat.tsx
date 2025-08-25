import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { 
  Send, 
  Users, 
  MessageCircle, 
  MoreHorizontal,
  Phone,
  Video,
  Search,
  Paperclip,
  Smile
} from 'lucide-react';

interface Message {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  timestamp: Date;
  type: 'text' | 'image' | 'file';
}

interface ChatParticipant {
  id: string;
  name: string;
  avatar?: string;
  isOnline: boolean;
  lastSeen?: Date;
}

interface RealTimeChatProps {
  groupId: string;
  currentUser: {
    id: string;
    name: string;
    avatar?: string;
  };
  participants: ChatParticipant[];
}

const RealTimeChat: React.FC<RealTimeChatProps> = ({ 
  groupId, 
  currentUser, 
  participants 
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [typingUsers, setTypingUsers] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const socketRef = useRef<WebSocket | null>(null);

  // Scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize WebSocket connection
  useEffect(() => {
    // Connect to WebSocket server
    const wsUrl = process.env.NODE_ENV === 'production' 
      ? `wss://${window.location.host}/socket.io/`
      : 'ws://localhost:5000/socket.io/';
    
    socketRef.current = new WebSocket(wsUrl);

    socketRef.current.onopen = () => {
      setIsConnected(true);
      console.log('Connected to chat server');
      
      // Join the group chat
      if (socketRef.current) {
        socketRef.current.send(JSON.stringify({
          type: 'join_group',
          groupId,
          userId: currentUser.id
        }));
      }
    };

    socketRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      switch (data.type) {
        case 'message':
          setMessages(prev => [...prev, {
            id: data.id,
            content: data.content,
            author: data.author,
            timestamp: new Date(data.timestamp),
            type: data.messageType || 'text'
          }]);
          break;
          
        case 'typing_start':
          if (data.userId !== currentUser.id) {
            setTypingUsers(prev => [...prev.filter(id => id !== data.userId), data.userId]);
          }
          break;
          
        case 'typing_stop':
          setTypingUsers(prev => prev.filter(id => id !== data.userId));
          break;
          
        case 'user_joined':
          // Handle user joined notification
          break;
          
        case 'user_left':
          // Handle user left notification
          break;
      }
    };

    socketRef.current.onclose = () => {
      setIsConnected(false);
      console.log('Disconnected from chat server');
    };

    socketRef.current.onerror = (error) => {
      console.error('WebSocket error:', error);
      setIsConnected(false);
    };

    // Cleanup on unmount
    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [groupId, currentUser.id]);

  // Handle typing indicators
  useEffect(() => {
    let typingTimeout: NodeJS.Timeout;
    
    if (isTyping && socketRef.current) {
      socketRef.current.send(JSON.stringify({
        type: 'typing_start',
        groupId,
        userId: currentUser.id
      }));
      
      typingTimeout = setTimeout(() => {
        setIsTyping(false);
        if (socketRef.current) {
          socketRef.current.send(JSON.stringify({
            type: 'typing_stop',
            groupId,
            userId: currentUser.id
          }));
        }
      }, 3000);
    }
    
    return () => {
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
    };
  }, [isTyping, groupId, currentUser.id]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !socketRef.current) return;

    const message = {
      type: 'message',
      groupId,
      content: newMessage.trim(),
      author: currentUser,
      timestamp: new Date(),
      messageType: 'text'
    };

    socketRef.current.send(JSON.stringify(message));
    setNewMessage('');
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    } else {
      setIsTyping(true);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getTypingText = () => {
    if (typingUsers.length === 0) return '';
    if (typingUsers.length === 1) {
      const user = participants.find(p => p.id === typingUsers[0]);
      return `${user?.name || 'Someone'} is typing...`;
    }
    return 'Multiple people are typing...';
  };

  return (
    <div className="flex h-[600px] bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Participants Sidebar */}
      <div className="w-80 border-r border-gray-200 flex flex-col">
        <CardHeader className="border-b border-gray-200">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Group Members</CardTitle>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="ghost">
                <Search className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {participants.map((participant) => (
              <motion.div
                key={participant.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={participant.avatar} />
                    <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {participant.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{participant.name}</p>
                  <p className="text-xs text-gray-500">
                    {participant.isOnline ? 'Online' : 
                     participant.lastSeen ? `Last seen ${formatTime(participant.lastSeen)}` : 'Offline'}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <CardHeader className="border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-lg">Group Chat</CardTitle>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="text-xs">
                    {participants.length} members
                  </Badge>
                  {isConnected && (
                    <Badge variant="outline" className="text-xs text-green-600">
                      Connected
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="ghost">
                <Phone className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost">
                <Video className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Messages Area */}
        <div className="flex-1 flex flex-col">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`flex ${message.author.id === currentUser.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md ${
                      message.author.id === currentUser.id
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-800'
                    } rounded-lg p-3`}>
                      <div className="flex items-center space-x-2 mb-1">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={message.author.avatar} />
                          <AvatarFallback className="text-xs">
                            {message.author.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-medium">{message.author.name}</span>
                      </div>
                      <p className="text-sm">{message.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {formatTime(message.timestamp)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {/* Typing Indicator */}
              {getTypingText() && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-gray-100 text-gray-600 rounded-lg p-3">
                    <p className="text-sm italic">{getTypingText()}</p>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="ghost">
                <Paperclip className="h-4 w-4" />
              </Button>
              <div className="flex-1 relative">
                <Input
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pr-20"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                >
                  <Smile className="h-4 w-4" />
                </Button>
              </div>
              <Button 
                onClick={handleSendMessage} 
                disabled={!newMessage.trim() || !isConnected}
                size="sm"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealTimeChat;
