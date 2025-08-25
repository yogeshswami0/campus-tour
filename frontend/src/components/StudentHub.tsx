import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { 
  MessageCircle, 
  Users, 
  FileText, 
  Send, 
  Plus, 
  Search,
  Heart,
  MessageSquare,
  Share,
  MoreHorizontal
} from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  collegeId: string;
}

interface Group {
  id: string;
  name: string;
  description: string;
  members: Student[];
  createdBy: string;
}

interface Post {
  id: string;
  content: string;
  author: Student;
  groupId?: string;
  likes: string[];
  comments: Comment[];
  createdAt: string;
  media?: string[];
}

interface Comment {
    id: string;
  content: string;
  author: Student;
  createdAt: string;
}

interface Message {
  id: string;
  content: string;
  author: Student;
  groupId: string;
  createdAt: string;
}

const StudentHub: React.FC<{ collegeId: string }> = ({ collegeId }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [groups, setGroups] = useState<Group[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [newPost, setNewPost] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [activeTab, setActiveTab] = useState('feed');

  // Mock data - replace with real API calls
  useEffect(() => {
    if (isLoggedIn && collegeId) {
      // Fetch groups, posts, and messages
      fetchGroups();
      fetchPosts();
    }
  }, [isLoggedIn, collegeId]);

  const fetchGroups = async () => {
    try {
      const response = await fetch(`/api/colleges/${collegeId}/groups`);
      if (response.ok) {
        const data = await response.json();
        setGroups(data);
      }
    } catch (error) {
      console.error('Error fetching groups:', error);
    }
  };

  const fetchPosts = async () => {
    try {
      const response = await fetch(`/api/colleges/${collegeId}/posts`);
      if (response.ok) {
        const data = await response.json();
        setPosts(data);
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const handleLogin = async (email: string) => {
    // Mock login - replace with real authentication
    const student: Student = {
      id: '1',
      name: 'John Doe',
      email,
        collegeId,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
    };
    setCurrentStudent(student);
    setIsLoggedIn(true);
  };

  const handleCreatePost = async () => {
    if (!newPost.trim() || !currentStudent) return;

    const post: Post = {
      id: Date.now().toString(),
      content: newPost,
      author: currentStudent,
      likes: [],
      comments: [],
      createdAt: new Date().toISOString(),
      groupId: selectedGroup?.id
    };

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post)
      });

      if (response.ok) {
        setPosts(prev => [post, ...prev]);
        setNewPost('');
      }
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !currentStudent || !selectedGroup) return;

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      author: currentStudent,
      groupId: selectedGroup.id,
      createdAt: new Date().toISOString()
    };

    try {
      const response = await fetch(`/api/groups/${selectedGroup.id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message)
      });

      if (response.ok) {
        setMessages(prev => [...prev, message]);
        setNewMessage('');
      }
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleLikePost = (postId: string) => {
    if (!currentStudent) return;
    
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const isLiked = post.likes.includes(currentStudent.id);
        return {
          ...post,
          likes: isLiked 
            ? post.likes.filter(id => id !== currentStudent.id)
            : [...post.likes, currentStudent.id]
        };
      }
      return post;
    }));
  };

  if (!isLoggedIn) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md mx-auto p-6"
      >
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 border-0 shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-800">
              Student Hub Login
            </CardTitle>
            <p className="text-gray-600">
              Connect with your college community
            </p>
        </CardHeader>
        <CardContent>
            <div className="space-y-4">
              <Input
                placeholder="Enter your college email"
                type="email"
                className="border-2 border-blue-200 focus:border-blue-500"
              />
            <Button 
                onClick={() => handleLogin('student@college.edu')}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
            >
                Join Student Hub
            </Button>
          </div>
        </CardContent>
      </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={currentStudent?.avatar} />
            <AvatarFallback>{currentStudent?.name?.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Student Hub</h1>
            <p className="text-gray-600">Welcome back, {currentStudent?.name}</p>
          </div>
        </div>
        <Button 
          variant="outline" 
          onClick={() => setIsLoggedIn(false)}
        >
          Logout
        </Button>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="feed" className="flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>Feed</span>
          </TabsTrigger>
          <TabsTrigger value="groups" className="flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Groups</span>
          </TabsTrigger>
          <TabsTrigger value="chat" className="flex items-center space-x-2">
            <MessageCircle className="h-4 w-4" />
            <span>Chat</span>
          </TabsTrigger>
          <TabsTrigger value="create" className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Create</span>
          </TabsTrigger>
        </TabsList>

        {/* Feed Tab */}
        <TabsContent value="feed" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create Post */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <div className="flex space-x-4">
                    <Avatar>
                      <AvatarImage src={currentStudent?.avatar} />
                      <AvatarFallback>{currentStudent?.name?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
          <Textarea
                        placeholder="What's on your mind?"
                        value={newPost}
                        onChange={(e) => setNewPost(e.target.value)}
                        className="min-h-[100px] resize-none"
                      />
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Plus className="h-4 w-4 mr-2" />
                            Photo
                          </Button>
                          <Button size="sm" variant="outline">
                            <Plus className="h-4 w-4 mr-2" />
                            Video
                          </Button>
                        </div>
                        <Button onClick={handleCreatePost} disabled={!newPost.trim()}>
                          Post
            </Button>
          </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Groups Sidebar */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Your Groups</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {groups.slice(0, 5).map((group) => (
                      <div
                        key={group.id}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
                        onClick={() => setSelectedGroup(group)}
                      >
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                          <Users className="h-5 w-5 text-white" />
                        </div>
                  <div className="flex-1">
                          <p className="font-medium text-sm">{group.name}</p>
                          <p className="text-xs text-gray-500">{group.members.length} members</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
                </div>
              </div>

          {/* Posts Feed */}
          <div className="space-y-6">
            {posts.map((post) => (
              <motion.div
                key={post.id} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Avatar>
                        <AvatarImage src={post.author.avatar} />
                        <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-medium">{post.author.name}</span>
                          <span className="text-gray-500">•</span>
                          <span className="text-gray-500 text-sm">
                            {new Date(post.createdAt).toLocaleDateString()}
                          </span>
                          {post.groupId && (
                            <>
                              <span className="text-gray-500">•</span>
                              <Badge variant="secondary" className="text-xs">
                                {groups.find(g => g.id === post.groupId)?.name}
                              </Badge>
                            </>
                      )}
                    </div>
                        <p className="text-gray-800 mb-4">{post.content}</p>
                        
                        {/* Post Actions */}
                        <div className="flex items-center space-x-6">
                  <button 
                    onClick={() => handleLikePost(post.id)}
                            className={`flex items-center space-x-2 text-sm ${
                              post.likes.includes(currentStudent?.id || '')
                                ? 'text-red-500'
                                : 'text-gray-500 hover:text-red-500'
                            }`}
                          >
                            <Heart className="h-4 w-4" />
                            <span>{post.likes.length}</span>
                  </button>
                          <button className="flex items-center space-x-2 text-sm text-gray-500 hover:text-blue-500">
                            <MessageSquare className="h-4 w-4" />
                            <span>{post.comments.length}</span>
                  </button>
                          <button className="flex items-center space-x-2 text-sm text-gray-500 hover:text-green-500">
                            <Share className="h-4 w-4" />
                            <span>Share</span>
                  </button>
                </div>
              </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Groups Tab */}
        <TabsContent value="groups" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.map((group) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer"
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                        <Users className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{group.name}</CardTitle>
                        <p className="text-sm text-gray-500">{group.members.length} members</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm mb-4">{group.description}</p>
                    <Button 
                      className="w-full"
                      onClick={() => setSelectedGroup(group)}
                    >
                      Join Group
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Chat Tab */}
        <TabsContent value="chat" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[600px]">
            {/* Groups List */}
            <div className="lg:col-span-1">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Groups</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[500px]">
                    <div className="space-y-2">
                      {groups.map((group) => (
                        <div
                          key={group.id}
                          className={`p-3 rounded-lg cursor-pointer transition-colors ${
                            selectedGroup?.id === group.id
                              ? 'bg-blue-50 border border-blue-200'
                              : 'hover:bg-gray-50'
                          }`}
                          onClick={() => setSelectedGroup(group)}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                              <Users className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-sm">{group.name}</p>
                              <p className="text-xs text-gray-500">{group.members.length} members</p>
                            </div>
                          </div>
                        </div>
                      ))}
              </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-3">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>
                    {selectedGroup ? selectedGroup.name : 'Select a group to start chatting'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-full flex flex-col">
                  {selectedGroup ? (
                    <>
                      {/* Messages */}
                      <ScrollArea className="flex-1 mb-4">
                        <div className="space-y-4">
                          {messages
                            .filter(msg => msg.groupId === selectedGroup.id)
                            .map((message) => (
                              <div
                                key={message.id}
                                className={`flex ${message.author.id === currentStudent?.id ? 'justify-end' : 'justify-start'}`}
                              >
                                <div className={`max-w-xs lg:max-w-md ${
                                  message.author.id === currentStudent?.id
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-gray-100 text-gray-800'
                                } rounded-lg p-3`}>
                                  <div className="flex items-center space-x-2 mb-1">
                                    <Avatar className="h-6 w-6">
                                      <AvatarImage src={message.author.avatar} />
                                      <AvatarFallback>{message.author.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <span className="text-xs font-medium">{message.author.name}</span>
                                  </div>
                                  <p className="text-sm">{message.content}</p>
                                  <p className="text-xs opacity-70 mt-1">
                                    {new Date(message.createdAt).toLocaleTimeString()}
                                  </p>
                                </div>
                              </div>
                            ))}
        </div>
                      </ScrollArea>

                      {/* Message Input */}
                      <div className="flex space-x-2">
                        <Input
                          placeholder="Type a message..."
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                          <Send className="h-4 w-4" />
            </Button>
                      </div>
                    </>
                  ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-500">
                      <div className="text-center">
                        <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Select a group to start chatting</p>
                      </div>
          </div>
        )}
      </CardContent>
    </Card>
            </div>
          </div>
        </TabsContent>

        {/* Create Tab */}
        <TabsContent value="create" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Create New Group</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Group name" />
                <Textarea placeholder="Group description" />
                <Button className="w-full">Create Group</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Create New Post</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea placeholder="What's on your mind?" />
                <div className="flex space-x-2">
                  <Button variant="outline" className="flex-1">
                    <Plus className="h-4 w-4 mr-2" />
                    Photo
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Plus className="h-4 w-4 mr-2" />
                    Video
                  </Button>
                </div>
                <Button className="w-full">Create Post</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
};

export default StudentHub;
