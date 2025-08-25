import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  MapPin, 
  Home, 
  Utensils, 
  Bus, 
  Star,
  Users,
  Thermometer,
  DollarSign,
  Shield,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import '../styles/campusInsights.css'; // Assuming you have a CSS file for styles

interface CityInsights {
  name: string;
  state: string;
  population: string;
  famousFor: string[];
  crimeRate: number; // per 1000 people
  avgRent: number; // per month
  livingIndex: number; // 1-10
  partTimeOpportunities: string[];
  climate: {
    summer: string;
    winter: string;
    monsoon: string;
  };
  foodCost: {
    meal: number;
    monthly: number;
  };
  transport: {
    publicTransport: string;
    autoFare: number;
    busFare: number;
    metroAvailable: boolean;
  };
  education: {
    topColleges: string[];
    studentPopulation: string;
  };
  nearbyAmenities: Amenity[];
  studentReviews: Review[];
}

interface Amenity {
  name: string;
  type: 'hospital' | 'restaurant' | 'shopping' | 'transport' | 'bank' | 'park' | 'education';
  distance: number; // in km
  rating: number;
  description: string;
}

interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  date: Date;
  category: 'safety' | 'food' | 'transport' | 'cost' | 'education' | 'overall';
}

// Utility functions
const getSafetyText = (crimeRate: number) => {
  if (crimeRate < 1) return 'Very Safe';
  if (crimeRate < 2) return 'Safe';
  if (crimeRate < 3) return 'Moderate';
  if (crimeRate < 4) return 'Caution Advised';
  return 'High Risk';
};

const getSafetyColor = (crimeRate: number) => {
  if (crimeRate < 1) return 'bg-green-100 text-green-800';
  if (crimeRate < 2) return 'bg-blue-100 text-blue-800';
  if (crimeRate < 3) return 'bg-yellow-100 text-yellow-800';
  if (crimeRate < 4) return 'bg-orange-100 text-orange-800';
  return 'bg-red-100 text-red-800';
};

const getCostLevel = (amount: number, type: 'rent' | 'food') => {
  const thresholds = type === 'rent' ? { low: 10000, high: 20000 } : { low: 5000, high: 8000 };
  if (amount < thresholds.low) return { level: 'Low', color: 'text-green-600' };
  if (amount < thresholds.high) return { level: 'Moderate', color: 'text-yellow-600' };
  return { level: 'High', color: 'text-red-600' };
};

// Mock data - replace with API calls
const cityInsights: Record<string, CityInsights> = {
    'Delhi': {
      name: 'Delhi',
      state: 'Delhi',
      population: '32 Million',
      famousFor: ['Historical Monuments', 'Educational Hub', 'Diverse Culture', 'Food'],
      crimeRate: 2.1,
      avgRent: 15000,
      livingIndex: 7.5,
      partTimeOpportunities: ['Tutoring', 'Freelancing', 'Retail', 'Food Delivery'],
      climate: {
        summer: 'Hot (35-45°C)',
        winter: 'Cold (5-20°C)',
        monsoon: 'Moderate (25-35°C)'
      },
      foodCost: {
        meal: 150,
        monthly: 8000
      },
      transport: {
        publicTransport: 'Excellent (Metro, Bus, Auto)',
        autoFare: 50,
        busFare: 20,
        metroAvailable: true
      },
      education: {
        topColleges: ['IIT Delhi', 'DTU', 'NSUT', 'Delhi University'],
        studentPopulation: '4 Million+'
      },
      nearbyAmenities: [
        {
          name: 'AIIMS Delhi',
          type: 'hospital',
          distance: 2.5,
          rating: 4.8,
          description: 'Premier medical institute and hospital'
        },
        {
          name: 'Connaught Place',
          type: 'shopping',
          distance: 3.0,
          rating: 4.2,
          description: 'Major shopping and entertainment hub'
        },
        {
          name: 'Khan Market',
          type: 'restaurant',
          distance: 1.8,
          rating: 4.5,
          description: 'Upscale restaurants and cafes'
        }
      ],
      studentReviews: [
        {
          id: '1',
          author: 'Rahul K.',
          rating: 4,
          content: 'Great city for students. Metro connectivity is excellent. Food options are diverse and affordable.',
          date: new Date('2024-01-10'),
          category: 'overall'
        },
        {
          id: '2',
          author: 'Priya S.',
          rating: 3,
          content: 'Safety is a concern, especially at night. But overall, good living conditions for students.',
          date: new Date('2024-01-08'),
          category: 'safety'
        }
      ]
    },
    'Jaipur': {
      name: 'Jaipur',
      state: 'Rajasthan',
      population: '4 Million',
      famousFor: ['Pink City', 'Heritage Sites', 'Jewelry', 'Handicrafts'],
      crimeRate: 1.5,
      avgRent: 12000,
      livingIndex: 8.2,
      partTimeOpportunities: ['Tourism', 'Retail', 'Content Creation', 'Tutoring'],
      climate: {
        summer: 'Very Hot (35-45°C)',
        winter: 'Cool (5-25°C)',
        monsoon: 'Moderate Rain (25-35°C)'
      },
      foodCost: {
        meal: 120,
        monthly: 6000
      },
      transport: {
        publicTransport: 'Good (Buses, Metro, Auto)',
        autoFare: 40,
        busFare: 15,
        metroAvailable: true
      },
      education: {
        topColleges: ['MNIT Jaipur', 'University of Rajasthan', 'Manipal University', 'JECRC'],
        studentPopulation: '500,000+'
      },
      nearbyAmenities: [
        {
          name: 'Sawai Man Singh Hospital',
          type: 'hospital',
          distance: 3.0,
          rating: 4.5,
          description: 'Government hospital with multiple specialties'
        },
        {
          name: 'World Trade Park',
          type: 'shopping',
          distance: 5.0,
          rating: 4.6,
          description: 'Premium shopping and entertainment complex'
        },
        {
          name: 'Central Park',
          type: 'park',
          distance: 2.5,
          rating: 4.3,
          description: 'Large public park with walking tracks'
        }
      ],
      studentReviews: [
        {
          id: 'j1',
          author: 'Priya M.',
          rating: 5,
          content: 'Beautiful city with rich culture. Cost of living is very reasonable for students.',
          date: new Date('2024-02-15'),
          category: 'overall'
        },
        {
          id: 'j2',
          author: 'Rahul S.',
          rating: 4,
          content: 'Great educational institutions and good public transport. Summers can be very hot though.',
          date: new Date('2024-01-20'),
          category: 'education'
        }
      ]
    },
    'Jamshedpur': {
      name: 'Jamshedpur',
      state: 'Jharkhand',
      population: '1.5 Million',
      famousFor: ['Steel City', 'Tata Group', 'Parks', 'Industrial Hub'],
      crimeRate: 1.2,
      avgRent: 8000,
      livingIndex: 7.8,
      partTimeOpportunities: ['Industrial Training', 'Coaching', 'Retail', 'Freelancing'],
      climate: {
        summer: 'Hot (30-40°C)',
        winter: 'Cool (10-25°C)',
        monsoon: 'Heavy Rain (25-35°C)'
      },
      foodCost: {
        meal: 100,
        monthly: 5000
      },
      transport: {
        publicTransport: 'Moderate (Buses, Auto)',
        autoFare: 35,
        busFare: 12,
        metroAvailable: false
      },
      education: {
        topColleges: ['XLRI', 'NIT Jamshedpur', 'CET Jamshedpur', 'Karim City College'],
        studentPopulation: '200,000+'
      },
      nearbyAmenities: [
        {
          name: 'Tata Main Hospital',
          type: 'hospital',
          distance: 2.0,
          rating: 4.4,
          description: 'Well-equipped hospital with multiple specialties'
        },
        {
          name: 'Jubilee Park',
          type: 'park',
          distance: 3.0,
          rating: 4.5,
          description: 'Beautifully maintained park with musical fountain'
        },
        {
          name: 'Sakchi Market',
          type: 'shopping',
          distance: 1.5,
          rating: 4.2,
          description: 'Popular shopping area with various stores'
        }
      ],
      studentReviews: [
        {
          id: 'js1',
          author: 'Amit K.',
          rating: 4,
          content: 'Peaceful city with good educational institutions. Cost of living is very affordable.',
          date: new Date('2024-02-10'),
          category: 'overall'
        },
        {
          id: 'js2',
          author: 'Neha P.',
          rating: 4,
          content: 'Great place to study with less distractions. Good industrial exposure opportunities.',
          date: new Date('2024-01-25'),
          category: 'education'
        }
      ]
    },
    'Mumbai': {
      name: 'Mumbai',
      state: 'Maharashtra',
      population: '20 Million',
      famousFor: ['Financial Capital', 'Bollywood', 'Marine Drive', 'Street Food'],
      crimeRate: 1.8,
      avgRent: 25000,
      livingIndex: 8.0,
      partTimeOpportunities: ['Retail', 'Hospitality', 'Content Creation', 'Freelancing'],
      climate: {
        summer: 'Hot & Humid (30-40°C)',
        winter: 'Mild (15-30°C)',
        monsoon: 'Heavy Rain (25-35°C)'
      },
      foodCost: {
        meal: 200,
        monthly: 10000
      },
      transport: {
        publicTransport: 'Good (Local Trains, Buses, Metro)',
        autoFare: 60,
        busFare: 25,
        metroAvailable: true
      },
      education: {
        topColleges: ['IIT Bombay', 'Mumbai University', 'St. Xavier\'s', 'NMIMS'],
        studentPopulation: '2.5 Million+'
      },
      nearbyAmenities: [
        {
          name: 'Tata Memorial Hospital',
          type: 'hospital',
          distance: 4.0,
          rating: 4.7,
          description: 'Specialized cancer treatment center'
        },
        {
          name: 'Phoenix MarketCity',
          type: 'shopping',
          distance: 2.5,
          rating: 4.3,
          description: 'Large shopping mall with entertainment'
        }
      ],
      studentReviews: [
        {
          id: '3',
          author: 'Amit P.',
          rating: 4,
          content: 'Expensive city but great opportunities. Local trains are crowded but efficient.',
          date: new Date('2024-01-12'),
          category: 'transport'
        }
      ]
    }
  };

const CampusInsights: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('Delhi');
  const cities = Object.keys(cityInsights);
  const currentCity = cityInsights[selectedCity];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <MapPin className="h-8 w-8 text-blue-600" />
            Campus Insights - {currentCity.name}
          </h1>
          <p className="text-muted-foreground mt-1">
            Explore detailed information about student life in {currentCity.name}, {currentCity.state}
          </p>
        </div>
        <div className="w-full md:w-72">
          <Select 
            value={selectedCity} 
            onValueChange={setSelectedCity}
          >
            <SelectTrigger className="w-full">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Search cities..." />
              </div>
            </SelectTrigger>
            <SelectContent>
              <div className="px-3 py-2 text-sm text-muted-foreground">
                Select a city to explore
              </div>
              {cities.map((city) => (
                <SelectItem key={city} value={city} className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{city}</span>
                  <Badge variant="outline" className="ml-auto text-xs">
                    {cityInsights[city].state}
                  </Badge>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-2xl font-semibold">{currentCity.name}, {currentCity.state}</h2>
              <Badge variant="outline" className="ml-2">
                <Users className="h-3 w-3 mr-1" /> {currentCity.population}
              </Badge>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {currentCity.famousFor.map((item, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {item}
                </Badge>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Shield className="h-4 w-4" />
                <span>Safety: {getSafetyText(currentCity.crimeRate)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Home className="h-4 w-4" />
                <span>Rent: ₹{currentCity.avgRent}/month</span>
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                <span>Living Index: {currentCity.livingIndex}/10</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4 text-gray-600">
          Everything you need to know about living in {currentCity.name}
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">City Overview</TabsTrigger>
          <TabsTrigger value="amenities">Nearby Places</TabsTrigger>
          <TabsTrigger value="reviews">Student Reviews</TabsTrigger>
          <TabsTrigger value="costs">Cost Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* City Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Shield className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-bold mb-1">{currentCity.crimeRate}</div>
                <div className="text-sm text-gray-600">Crime Rate (per 1000)</div>
                <Badge className={`mt-2 ${getSafetyColor(currentCity.crimeRate)}`}>
                  {getSafetyText(currentCity.crimeRate)}
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Home className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold mb-1">₹{currentCity.avgRent.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Avg Monthly Rent</div>
                <Badge className={`mt-2 ${getCostLevel(currentCity.avgRent, 'rent').color}`}>
                  {getCostLevel(currentCity.avgRent, 'rent').level}
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Utensils className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <div className="text-2xl font-bold mb-1">₹{currentCity.foodCost.monthly.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Monthly Food Cost</div>
                <Badge className={`mt-2 ${getCostLevel(currentCity.foodCost.monthly, 'food').color}`}>
                  {getCostLevel(currentCity.foodCost.monthly, 'food').level}
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Bus className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <div className="text-2xl font-bold mb-1">₹{currentCity.transport.busFare}</div>
                <div className="text-sm text-gray-600">Bus Fare</div>
                <Badge variant="outline" className="mt-2">
                  Good Connectivity
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Climate & Transport */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Thermometer className="h-5 w-5 text-red-600" />
                  Climate
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                  <span className="font-medium">Summer</span>
                  <span>{currentCity.climate.summer}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="font-medium">Winter</span>
                  <span>{currentCity.climate.winter}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="font-medium">Monsoon</span>
                  <span>{currentCity.climate.monsoon}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bus className="h-5 w-5 text-blue-600" />
                  Public Transport
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="font-medium mb-1">Availability</div>
                  <div className="text-sm text-gray-600">{currentCity.transport.publicTransport}</div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="font-medium">Auto Fare</div>
                    <div className="text-sm text-gray-600">₹{currentCity.transport.autoFare}</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg text-center">
                    <div className="font-medium">Bus Fare</div>
                    <div className="text-sm text-gray-600">₹{currentCity.transport.busFare}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Education & Opportunities */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-purple-600" />
                  Top Educational Institutions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {currentCity.education.topColleges.map((college, index) => (
                    <div key={index} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                        <GraduationCap className="h-4 w-4 text-purple-600" />
                      </div>
                      <span className="text-sm">{college}</span>
                    </div>
                  ))}
                  <div className="text-sm text-muted-foreground mt-2">
                    Student Population: {currentCity.education.studentPopulation}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-green-600" />
                  Part-time Opportunities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {currentCity.partTimeOpportunities.map((opportunity, index) => (
                    <Badge key={index} variant="outline" className="gap-1">
                      <Briefcase className="h-3 w-3" />
                      {opportunity}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-700">
                    {currentCity.name} offers various part-time opportunities for students to gain experience and earn while they learn.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="amenities" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Nearby Amenities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentCity.nearbyAmenities.map((amenity, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{amenity.name}</h4>
                        <p className="text-sm text-gray-600">{amenity.description}</p>
                      </div>
                      <Badge variant="outline">{amenity.type}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">{amenity.distance} km away</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">{amenity.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                Student Reviews
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentCity.studentReviews.map((review) => (
                  <div key={review.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold">{review.author}</h4>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {review.category}
                          </Badge>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">
                        {review.date.toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-700">{review.content}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="costs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                Cost Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Monthly Budget */}
                <div>
                  <h4 className="font-semibold mb-4">Estimated Monthly Budget</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span>Rent (Shared Accommodation)</span>
                      <span className="font-semibold">₹{currentCity.avgRent.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span>Food (3 meals/day)</span>
                      <span className="font-semibold">₹{currentCity.foodCost.monthly.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span>Transportation</span>
                      <span className="font-semibold">₹2,000</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span>Utilities & Internet</span>
                      <span className="font-semibold">₹1,500</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span>Miscellaneous</span>
                      <span className="font-semibold">₹2,000</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg border-t-2 border-blue-200">
                      <span className="font-semibold">Total Monthly Cost</span>
                      <span className="font-bold text-lg text-blue-600">
                        ₹{(currentCity.avgRent + currentCity.foodCost.monthly + 5500).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Cost Comparison */}
                <div>
                  <h4 className="font-semibold mb-4">Cost Comparison with Other Cities</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-lg font-semibold text-green-600">Delhi</div>
                      <div className="text-2xl font-bold">₹{cityInsights['Delhi'].avgRent.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Avg Rent</div>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-lg font-semibold text-blue-600">Mumbai</div>
                      <div className="text-2xl font-bold">₹{cityInsights['Mumbai'].avgRent.toLocaleString()}</div>
                      <div className="text-sm text-gray-600">Avg Rent</div>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-lg font-semibold text-purple-600">Bangalore</div>
                      <div className="text-2xl font-bold">₹18,000</div>
                      <div className="text-sm text-gray-600">Avg Rent</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CampusInsights;