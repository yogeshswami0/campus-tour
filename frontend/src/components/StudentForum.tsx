import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  MessageSquare, 
  Plus, 
  Search, 
  Filter,
  ThumbsUp,
  ThumbsDown,
  Award,
  User,
  Clock,
  Eye,
  MessageCircle
} from 'lucide-react';

interface Question {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  author: {
    id: string;
    name: string;
    isAnonymous: boolean;
    isVerified: boolean;
    college: string;
  };
  createdAt: Date;
  views: number;
  upvotes: number;
  downvotes: number;
  answers: Answer[];
  isResolved: boolean;
}

interface Answer {
  id: string;
  content: string;
  author: {
    id: string;
    name: string;
    isAnonymous: boolean;
    isVerified: boolean;
    college: string;
    credibility: number;
  };
  createdAt: Date;
  upvotes: number;
  downvotes: number;
  isAccepted: boolean;
}

const StudentForum: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAskForm, setShowAskForm] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    title: '',
    content: '',
    category: '',
    tags: ''
  });

  const categories = [
    'Admissions',
    'Academics',
    'Placements',
    'Hostel Life',
    'Campus Life',
    'Technical',
    'General'
  ];

  // Mock data
  useEffect(() => {
    const mockQuestions: Question[] = [
      {
        id: '1',
        title: 'How is the hostel life at IIT Delhi?',
        content: 'I\'m planning to join IIT Delhi and want to know about the hostel facilities, food quality, and overall living experience. Any current students who can share their experience?',
        category: 'Hostel Life',
        tags: ['IIT Delhi', 'Hostel', 'Food', 'Living'],
        author: {
          id: 'user1',
          name: 'Anonymous Student',
          isAnonymous: true,
          isVerified: false,
          college: 'IIT Delhi'
        },
        createdAt: new Date('2024-01-15'),
        views: 245,
        upvotes: 12,
        downvotes: 2,
        answers: [
          {
            id: 'ans1',
            content: 'I\'m a 3rd year student at IIT Delhi. The hostel life is quite good. The facilities are decent, food quality varies but generally acceptable. The best part is the community feeling and the 24/7 study environment.',
            author: {
              id: 'user2',
              name: 'Rahul Kumar',
              isAnonymous: false,
              isVerified: true,
              college: 'IIT Delhi',
              credibility: 95
            },
            createdAt: new Date('2024-01-16'),
            upvotes: 8,
            downvotes: 1,
            isAccepted: true
          }
        ],
        isResolved: true
      },
      {
        id: '2',
        title: 'What\'s the placement scenario for CSE at NIT Trichy?',
        content: 'I\'m interested in Computer Science at NIT Trichy. Can someone share the recent placement statistics and which companies visit the campus?',
        category: 'Placements',
        tags: ['NIT Trichy', 'CSE', 'Placements', 'Companies'],
        author: {
          id: 'user3',
          name: 'Anonymous Student',
          isAnonymous: true,
          isVerified: false,
          college: 'NIT Trichy'
        },
        createdAt: new Date('2024-01-14'),
        views: 189,
        upvotes: 15,
        downvotes: 0,
        answers: [],
        isResolved: false
      }
    ];
    setQuestions(mockQuestions);
  }, []);

  const filteredQuestions = questions.filter(q => {
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         q.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         q.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || q.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAskQuestion = () => {
    if (!newQuestion.title || !newQuestion.content || !newQuestion.category) return;

    const question: Question = {
      id: Date.now().toString(),
      title: newQuestion.title,
      content: newQuestion.content,
      category: newQuestion.category,
      tags: newQuestion.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      author: {
        id: 'current-user',
        name: 'Anonymous Student',
        isAnonymous: true,
        isVerified: false,
        college: 'Current College'
      },
      createdAt: new Date(),
      views: 0,
      upvotes: 0,
      downvotes: 0,
      answers: [],
      isResolved: false
    };

    setQuestions(prev => [question, ...prev]);
    setNewQuestion({ title: '', content: '', category: '', tags: '' });
    setShowAskForm(false);
  };

  const handleVote = (questionId: string, type: 'upvote' | 'downvote') => {
    setQuestions(prev => prev.map(q => {
      if (q.id === questionId) {
        return {
          ...q,
          upvotes: type === 'upvote' ? q.upvotes + 1 : q.upvotes,
          downvotes: type === 'downvote' ? q.downvotes + 1 : q.downvotes
        };
      }
      return q;
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-blue-600" />
            Student Q&A Forum
          </CardTitle>
          <p className="text-gray-600">
            Ask questions anonymously and get answers from verified students
          </p>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex gap-4 mb-4">
                <div className="flex-1">
                  <Input
                    placeholder="Search questions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={() => setShowAskForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Ask Question
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Ask Question Form */}
          {showAskForm && (
            <Card>
              <CardHeader>
                <CardTitle>Ask a Question</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Question Title</label>
                  <Input
                    placeholder="What's your question?"
                    value={newQuestion.title}
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Question Details</label>
                  <Textarea
                    placeholder="Provide more details about your question..."
                    value={newQuestion.content}
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, content: e.target.value }))}
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Category</label>
                    <Select value={newQuestion.category} onValueChange={(value) => setNewQuestion(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Tags (comma separated)</label>
                    <Input
                      placeholder="e.g., IIT Delhi, Hostel, Food"
                      value={newQuestion.tags}
                      onChange={(e) => setNewQuestion(prev => ({ ...prev, tags: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleAskQuestion} disabled={!newQuestion.title || !newQuestion.content || !newQuestion.category}>
                    Post Question
                  </Button>
                  <Button variant="outline" onClick={() => setShowAskForm(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Questions List */}
          <div className="space-y-4">
            {filteredQuestions.map((question) => (
              <Card key={question.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedQuestion(question)}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{question.title}</h3>
                      <p className="text-gray-600 text-sm line-clamp-2">{question.content}</p>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Badge variant={question.isResolved ? "default" : "secondary"}>
                        {question.isResolved ? "Resolved" : "Open"}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {question.views}
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="h-4 w-4" />
                        {question.answers.length}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {question.createdAt.toLocaleDateString()}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVote(question.id, 'upvote');
                        }}
                      >
                        <ThumbsUp className="h-4 w-4 mr-1" />
                        {question.upvotes}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleVote(question.id, 'downvote');
                        }}
                      >
                        <ThumbsDown className="h-4 w-4 mr-1" />
                        {question.downvotes}
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-3">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs">
                        {question.author.isAnonymous ? 'A' : question.author.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-gray-600">
                      {question.author.isAnonymous ? 'Anonymous Student' : question.author.name}
                    </span>
                    {question.author.isVerified && (
                      <Badge variant="outline" className="text-xs">
                        <Award className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-3">
                    {question.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Forum Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Questions</span>
                <span className="font-semibold">{questions.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Resolved</span>
                <span className="font-semibold text-green-600">{questions.filter(q => q.isResolved).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Open</span>
                <span className="font-semibold text-orange-600">{questions.filter(q => !q.isResolved).length}</span>
              </div>
            </CardContent>
          </Card>

          {/* Categories */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {categories.map((category) => (
                  <div
                    key={category}
                    className="flex justify-between items-center p-2 rounded hover:bg-gray-50 cursor-pointer"
                    onClick={() => setSelectedCategory(category)}
                  >
                    <span className="text-sm">{category}</span>
                    <Badge variant="outline" className="text-xs">
                      {questions.filter(q => q.category === category).length}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Question Detail Modal */}
      {selectedQuestion && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{selectedQuestion.title}</CardTitle>
                <Button variant="outline" size="sm" onClick={() => setSelectedQuestion(null)}>
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Question Details */}
              <div className="border-b pb-4">
                <p className="text-gray-700 mb-4">{selectedQuestion.content}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        {selectedQuestion.author.isAnonymous ? 'A' : selectedQuestion.author.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <span className="text-sm font-medium">
                        {selectedQuestion.author.isAnonymous ? 'Anonymous Student' : selectedQuestion.author.name}
                      </span>
                      {selectedQuestion.author.isVerified && (
                        <Badge variant="outline" className="ml-2 text-xs">
                          <Award className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">
                    {selectedQuestion.createdAt.toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Answers */}
              <div>
                <h3 className="font-semibold mb-4">Answers ({selectedQuestion.answers.length})</h3>
                <div className="space-y-4">
                  {selectedQuestion.answers.map((answer) => (
                    <div key={answer.id} className="border rounded-lg p-4">
                      <p className="text-gray-700 mb-4">{answer.content}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback>
                              {answer.author.isAnonymous ? 'A' : answer.author.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <span className="text-sm font-medium">
                              {answer.author.isAnonymous ? 'Anonymous Student' : answer.author.name}
                            </span>
                            {answer.author.isVerified && (
                              <Badge variant="outline" className="ml-2 text-xs">
                                <Award className="h-3 w-3 mr-1" />
                                Verified ({answer.author.credibility}% credibility)
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            {answer.upvotes}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <ThumbsDown className="h-4 w-4 mr-1" />
                            {answer.downvotes}
                          </Button>
                          {answer.isAccepted && (
                            <Badge variant="default" className="text-xs">
                              Accepted Answer
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Answer */}
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-4">Add Your Answer</h3>
                <Textarea
                  placeholder="Write your answer..."
                  rows={4}
                  className="mb-4"
                />
                <div className="flex gap-2">
                  <Button>Post Answer</Button>
                  <Button variant="outline">Post Anonymously</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default StudentForum;
