import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Calendar, 
  TrendingUp, 
  Bell, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Target,
  BarChart3
} from 'lucide-react';

interface AdmissionEvent {
  id: string;
  title: string;
  date: Date;
  type: 'registration' | 'choice-filling' | 'mock-allotment' | 'document-upload' | 'seat-allotment' | 'reporting';
  status: 'upcoming' | 'active' | 'completed';
  description: string;
  importance: 'high' | 'medium' | 'low';
}

interface CutoffTrend {
  college: string;
  branch: string;
  category: string;
  year2020: number;
  year2021: number;
  year2022: number;
  year2023: number;
  year2024: number;
  trend: 'increasing' | 'decreasing' | 'stable';
}

const AdmissionTracker: React.FC = () => {
  const [selectedExam, setSelectedExam] = useState('JEE Main');
  const [selectedCategory, setSelectedCategory] = useState('General');
  const [userRank, setUserRank] = useState<number>(0);
  const [trackedColleges, setTrackedColleges] = useState<string[]>([]);

  const exams = ['JEE Main', 'JEE Advanced', 'BITSAT', 'VITEEE', 'SRMJEEE'];
  const categories = ['General', 'OBC-NCL', 'SC', 'ST', 'EWS'];

  // Mock admission timeline
  const admissionTimeline: AdmissionEvent[] = [
    {
      id: '1',
      title: 'JEE Main Registration',
      date: new Date('2024-12-15'),
      type: 'registration',
      status: 'completed',
      description: 'Registration for JEE Main 2024',
      importance: 'high'
    },
    {
      id: '2',
      title: 'JEE Main Exam',
      date: new Date('2024-01-27'),
      type: 'registration',
      status: 'completed',
      description: 'JEE Main 2024 examination',
      importance: 'high'
    },
    {
      id: '3',
      title: 'JoSAA Registration',
      date: new Date('2024-06-10'),
      type: 'registration',
      status: 'upcoming',
      description: 'Registration for JoSAA counseling',
      importance: 'high'
    },
    {
      id: '4',
      title: 'Choice Filling',
      date: new Date('2024-06-15'),
      type: 'choice-filling',
      status: 'upcoming',
      description: 'Fill your college and branch preferences',
      importance: 'high'
    },
    {
      id: '5',
      title: 'Mock Allotment',
      date: new Date('2024-06-25'),
      type: 'mock-allotment',
      status: 'upcoming',
      description: 'Check your likely seat allocation',
      importance: 'medium'
    },
    {
      id: '6',
      title: 'Document Upload',
      date: new Date('2024-07-01'),
      type: 'document-upload',
      status: 'upcoming',
      description: 'Upload required documents',
      importance: 'high'
    },
    {
      id: '7',
      title: 'Round 1 Seat Allotment',
      date: new Date('2024-07-10'),
      type: 'seat-allotment',
      status: 'upcoming',
      description: 'First round of seat allocation',
      importance: 'high'
    }
  ];

  // Mock cutoff trends
  const cutoffTrends: CutoffTrend[] = [
    {
      college: 'IIT Delhi',
      branch: 'Computer Science',
      category: 'General',
      year2020: 100,
      year2021: 95,
      year2022: 90,
      year2023: 85,
      year2024: 80,
      trend: 'decreasing'
    },
    {
      college: 'IIT Bombay',
      branch: 'Computer Science',
      category: 'General',
      year2020: 120,
      year2021: 115,
      year2022: 110,
      year2023: 105,
      year2024: 100,
      trend: 'decreasing'
    },
    {
      college: 'NIT Trichy',
      branch: 'Computer Science',
      category: 'General',
      year2020: 500,
      year2021: 480,
      year2022: 460,
      year2023: 450,
      year2024: 440,
      trend: 'decreasing'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600';
      case 'active': return 'text-blue-600';
      case 'upcoming': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="h-4 w-4 text-red-600" />;
      case 'decreasing': return <TrendingUp className="h-4 w-4 text-green-600 rotate-180" />;
      case 'stable': return <BarChart3 className="h-4 w-4 text-blue-600" />;
      default: return null;
    }
  };

  const getDaysUntil = (date: Date) => {
    const today = new Date();
    const diffTime = date.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getProgressPercentage = () => {
    const totalEvents = admissionTimeline.length;
    const completedEvents = admissionTimeline.filter(event => event.status === 'completed').length;
    return (completedEvents / totalEvents) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            Admission Tracker
          </CardTitle>
          <p className="text-gray-600">
            Track important dates, cutoff trends, and get alerts for your admission process
          </p>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                Admission Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Overall Progress</span>
                    <span>{getProgressPercentage().toFixed(1)}%</span>
                  </div>
                  <Progress value={getProgressPercentage()} className="h-2" />
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {admissionTimeline.filter(e => e.status === 'completed').length}
                    </div>
                    <div className="text-sm text-gray-600">Completed</div>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {admissionTimeline.filter(e => e.status === 'active').length}
                    </div>
                    <div className="text-sm text-gray-600">Active</div>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">
                      {admissionTimeline.filter(e => e.status === 'upcoming').length}
                    </div>
                    <div className="text-sm text-gray-600">Upcoming</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-purple-600" />
                Admission Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {admissionTimeline.map((event, index) => (
                  <div key={event.id} className="flex items-start gap-4 p-4 border rounded-lg">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      event.status === 'completed' ? 'bg-green-100' :
                      event.status === 'active' ? 'bg-blue-100' : 'bg-orange-100'
                    }`}>
                      {event.status === 'completed' ? (
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      ) : event.status === 'active' ? (
                        <Clock className="h-6 w-6 text-blue-600" />
                      ) : (
                        <AlertCircle className="h-6 w-6 text-orange-600" />
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold">{event.title}</h4>
                        <Badge className={getImportanceColor(event.importance)}>
                          {event.importance}
                        </Badge>
                        <Badge variant="outline" className={getStatusColor(event.status)}>
                          {event.status}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{event.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{event.date.toLocaleDateString()}</span>
                        {event.status === 'upcoming' && (
                          <span className="text-orange-600">
                            {getDaysUntil(event.date)} days remaining
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cutoff Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-red-600" />
                Cutoff Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cutoffTrends.map((trend) => (
                  <div key={`${trend.college}-${trend.branch}`} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{trend.college}</h4>
                        <p className="text-sm text-gray-600">{trend.branch} - {trend.category}</p>
                      </div>
                      {getTrendIcon(trend.trend)}
                    </div>
                    
                    <div className="grid grid-cols-5 gap-2 text-center">
                      <div>
                        <div className="text-xs text-gray-500">2020</div>
                        <div className="font-semibold">{trend.year2020}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">2021</div>
                        <div className="font-semibold">{trend.year2021}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">2022</div>
                        <div className="font-semibold">{trend.year2022}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">2023</div>
                        <div className="font-semibold">{trend.year2023}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">2024</div>
                        <div className="font-semibold text-blue-600">{trend.year2024}</div>
                      </div>
                    </div>
                    
                    <div className="mt-3 flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Bell className="h-4 w-4 mr-1" />
                        Track
                      </Button>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Tracker Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Exam</label>
                <Select value={selectedExam} onValueChange={setSelectedExam}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {exams.map(exam => (
                      <SelectItem key={exam} value={exam}>{exam}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-medium mb-2 block">Your Rank</label>
                <Input
                  type="number"
                  placeholder="Enter your rank"
                  value={userRank}
                  onChange={(e) => setUserRank(Number(e.target.value))}
                />
              </div>
              
              <Button className="w-full">
                <Bell className="h-4 w-4 mr-2" />
                Enable Alerts
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {admissionTimeline
                  .filter(event => event.status === 'upcoming')
                  .slice(0, 3)
                  .map((event) => (
                    <div key={event.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                        <Calendar className="h-4 w-4 text-orange-600" />
                      </div>
                      <div className="flex-1">
                        <h5 className="font-medium text-sm">{event.title}</h5>
                        <p className="text-xs text-gray-500">
                          {event.date.toLocaleDateString()} ({getDaysUntil(event.date)} days)
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* Alerts */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">JoSAA Registration Opens</p>
                    <p className="text-xs text-gray-600">Registration for JoSAA 2024 starts tomorrow</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">JEE Main Result Declared</p>
                    <p className="text-xs text-gray-600">Your JEE Main result is now available</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdmissionTracker;
