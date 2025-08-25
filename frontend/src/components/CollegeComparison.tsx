import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Scale, 
  Trophy, 
  Users, 
  Building, 
  DollarSign, 
  MapPin,
  Star,
  TrendingUp
} from 'lucide-react';

interface ComparisonMetrics {
  id: string;
  name: string;
  nirfRank: number;
  nirfScore: number;
  studentCount: number;
  facultyCount: number;
  placementRate: number;
  avgPackage: number;
  highestPackage: number;
  location: string;
  type: string;
  establishedYear: number;
  website: string;
}

const CollegeComparison: React.FC = () => {
  const [selectedColleges, setSelectedColleges] = useState<string[]>([]);
  const [comparisonData, setComparisonData] = useState<ComparisonMetrics[]>([]);

  const { data: colleges } = useQuery({
    queryKey: ['/api/colleges', { limit: 100 }],
  });

  const handleCollegeSelect = (collegeId: string) => {
    if (selectedColleges.includes(collegeId)) {
      setSelectedColleges(prev => prev.filter(id => id !== collegeId));
    } else if (selectedColleges.length < 3) {
      setSelectedColleges(prev => [...prev, collegeId]);
    }
  };

  const getComparisonData = (collegeId: string): ComparisonMetrics => {
    const college = colleges?.find(c => c.id === collegeId);
    return {
      id: college?.id || '',
      name: college?.name || '',
      nirfRank: college?.nirfRank || 0,
      nirfScore: parseFloat(college?.nirfScore || '0'),
      studentCount: college?.studentCount || 0,
      facultyCount: college?.facultyCount || 0,
      placementRate: 85, // Mock data
      avgPackage: 800000, // Mock data
      highestPackage: 4500000, // Mock data
      location: college?.location || '',
      type: college?.type || '',
      establishedYear: college?.establishedYear || 0,
      website: college?.website || ''
    };
  };

  const comparisonMetrics = selectedColleges.map(getComparisonData);

  const getRating = (value: number, max: number) => (value / max) * 100;

  const generateProsCons = (college: ComparisonMetrics) => {
    const pros = [];
    const cons = [];

    if (college.nirfRank <= 10) pros.push('Top 10 NIRF ranking');
    else if (college.nirfRank <= 50) pros.push('Good NIRF ranking');
    else cons.push('Lower NIRF ranking');

    if (college.placementRate >= 90) pros.push('Excellent placement rate');
    else if (college.placementRate >= 80) pros.push('Good placement rate');
    else cons.push('Lower placement rate');

    if (college.avgPackage >= 1000000) pros.push('High average package');
    else if (college.avgPackage >= 500000) pros.push('Decent average package');
    else cons.push('Lower average package');

    return { pros, cons };
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-blue-600" />
            College Comparison Tool
          </CardTitle>
          <p className="text-gray-600">
            Compare up to 3 colleges side-by-side to make an informed decision
          </p>
        </CardHeader>
      </Card>

      {/* College Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Select Colleges to Compare</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((index) => (
              <div key={index} className="space-y-2">
                <label className="text-sm font-medium">College {index}</label>
                <Select onValueChange={(value) => handleCollegeSelect(value)}>
                  <SelectTrigger>
                    <SelectValue placeholder={`Select college ${index}`} />
                  </SelectTrigger>
                  <SelectContent>
                    {colleges?.map((college) => (
                      <SelectItem 
                        key={college.id} 
                        value={college.id}
                        disabled={selectedColleges.includes(college.id) && !selectedColleges[index - 1]?.includes(college.id)}
                      >
                        {college.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {comparisonMetrics.length > 0 && (
        <>
          {/* Comparison Table */}
          <Card>
            <CardHeader>
              <CardTitle>Comparison Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="academics">Academics</TabsTrigger>
                  <TabsTrigger value="placements">Placements</TabsTrigger>
                  <TabsTrigger value="analysis">Analysis</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {comparisonMetrics.map((college) => (
                      <Card key={college.id} className="p-4">
                        <div className="text-center mb-4">
                          <h3 className="font-bold text-lg mb-2">{college.name}</h3>
                          <Badge variant="outline">{college.type}</Badge>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <Trophy className="h-4 w-4 text-yellow-600" />
                            <span className="text-sm">NIRF Rank: #{college.nirfRank || 'N/A'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-blue-600" />
                            <span className="text-sm">{college.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-green-600" />
                            <span className="text-sm">{college.studentCount.toLocaleString()} students</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4 text-purple-600" />
                            <span className="text-sm">Est. {college.establishedYear}</span>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="academics" className="space-y-4">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Metric</th>
                          {comparisonMetrics.map((college) => (
                            <th key={college.id} className="text-center p-2">{college.name}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="p-2 font-medium">NIRF Rank</td>
                          {comparisonMetrics.map((college) => (
                            <td key={college.id} className="text-center p-2">
                              #{college.nirfRank || 'N/A'}
                            </td>
                          ))}
                        </tr>
                        <tr className="border-b">
                          <td className="p-2 font-medium">NIRF Score</td>
                          {comparisonMetrics.map((college) => (
                            <td key={college.id} className="text-center p-2">
                              {college.nirfScore.toFixed(2)}
                            </td>
                          ))}
                        </tr>
                        <tr className="border-b">
                          <td className="p-2 font-medium">Student Count</td>
                          {comparisonMetrics.map((college) => (
                            <td key={college.id} className="text-center p-2">
                              {college.studentCount.toLocaleString()}
                            </td>
                          ))}
                        </tr>
                        <tr className="border-b">
                          <td className="p-2 font-medium">Faculty Count</td>
                          {comparisonMetrics.map((college) => (
                            <td key={college.id} className="text-center p-2">
                              {college.facultyCount.toLocaleString()}
                            </td>
                          ))}
                        </tr>
                        <tr>
                          <td className="p-2 font-medium">Faculty-Student Ratio</td>
                          {comparisonMetrics.map((college) => (
                            <td key={college.id} className="text-center p-2">
                              {college.studentCount > 0 ? (college.facultyCount / college.studentCount * 100).toFixed(1) : 'N/A'}%
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </TabsContent>

                <TabsContent value="placements" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {comparisonMetrics.map((college) => (
                      <Card key={college.id} className="p-4">
                        <h4 className="font-semibold mb-4">{college.name}</h4>
                        
                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Placement Rate</span>
                              <span>{college.placementRate}%</span>
                            </div>
                            <Progress value={college.placementRate} className="h-2" />
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-sm">Average Package:</span>
                              <span className="font-medium">₹{(college.avgPackage / 100000).toFixed(1)}L</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm">Highest Package:</span>
                              <span className="font-medium">₹{(college.highestPackage / 100000).toFixed(1)}L</span>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="analysis" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {comparisonMetrics.map((college) => {
                      const { pros, cons } = generateProsCons(college);
                      return (
                        <Card key={college.id} className="p-4">
                          <h4 className="font-semibold mb-4">{college.name}</h4>
                          
                          <div className="space-y-4">
                            <div>
                              <h5 className="font-medium text-green-700 mb-2 flex items-center gap-1">
                                <Star className="h-4 w-4" />
                                Pros
                              </h5>
                              <ul className="space-y-1">
                                {pros.map((pro, index) => (
                                  <li key={index} className="text-sm text-green-600 flex items-center gap-1">
                                    <div className="w-1 h-1 bg-green-600 rounded-full"></div>
                                    {pro}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div>
                              <h5 className="font-medium text-red-700 mb-2 flex items-center gap-1">
                                <TrendingUp className="h-4 w-4" />
                                Cons
                              </h5>
                              <ul className="space-y-1">
                                {cons.map((con, index) => (
                                  <li key={index} className="text-sm text-red-600 flex items-center gap-1">
                                    <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                                    {con}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button className="flex-1">
              <TrendingUp className="h-4 w-4 mr-2" />
              Export Comparison
            </Button>
            <Button variant="outline" className="flex-1">
              <Star className="h-4 w-4 mr-2" />
              Save to Favorites
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default CollegeComparison;
