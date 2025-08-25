import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import FacultyDirectory from "@/components/FacultyDirectory";
import DepartmentCard from "@/components/DepartmentCard";
import InfrastructureGallery from "@/components/InfrastructureGallery";
import StudentHub from "@/components/StudentHub";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import "../animations.css";

export default function CollegePage() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();

  const { data: college, isLoading: collegeLoading } = useQuery({
    queryKey: ['/api/colleges', id],
    enabled: !!id,
  });

  const { data: currentRanking } = useQuery({
    queryKey: ['/api/colleges', id, 'nirf/current'],
    enabled: !!id,
  });

  const { data: departments } = useQuery({
    queryKey: ['/api/colleges', id, 'departments'],
    enabled: !!id,
  });

  const { data: recruiters } = useQuery({
    queryKey: ['/api/colleges', id, 'recruiters'],
    enabled: !!id,
  });

  const { data: events } = useQuery({
    queryKey: ['/api/colleges', id, 'events'],
    enabled: !!id,
  });

  if (!id) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4 animate-pop-in">Invalid College ID</h1>
          <p className="text-gray-600 mb-8">Please provide a valid college ID.</p>
          <a href="/" className="text-academic-blue hover:text-deep-blue font-medium">
            ← Back to Home
          </a>
        </div>
      </div>
    );
  }

  if (collegeLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="h-64 w-full mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Skeleton className="h-96 w-full" />
            </div>
            <div className="space-y-8">
              <Skeleton className="h-64 w-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!college) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4 animate-pop-in" data-testid="error-title">College Not Found</h1>
          <p className="text-gray-600 mb-8" data-testid="error-message">The college you're looking for doesn't exist or may have been removed.</p>
          <a href="/" className="text-academic-blue hover:text-deep-blue font-medium" data-testid="link-home">
            ← Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* College Header */}
        <Card className="overflow-hidden mb-8 animate-fade-in-up" data-testid="college-header">
          <div 
            className="h-64 bg-cover bg-center relative"
            style={{
              backgroundImage: college.bannerUrl 
                ? `url(${college.bannerUrl})` 
                : 'url(https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=800)'
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-30"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h1 className="text-4xl font-bold mb-2 animate-pop-in" data-testid="college-name">{college.name}</h1>
              <p className="text-lg" data-testid="college-location">
                {college.location} • Est. {college.establishedYear || 'N/A'}
              </p>
            </div>
          </div>
          
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center" data-testid="stat-nirf-rank">
                <div className="text-2xl font-bold text-academic-blue">
                  {currentRanking?.overallRank ? `#${currentRanking.overallRank}` : 'N/A'}
                </div>
                <div className="text-sm text-gray-600">NIRF Rank 2024</div>
              </div>
              <div className="text-center" data-testid="stat-nirf-score">
                <div className="text-2xl font-bold text-academic-blue">
                  {currentRanking?.overallScore || 'N/A'}
                </div>
                <div className="text-sm text-gray-600">NIRF Score</div>
              </div>
              <div className="text-center" data-testid="stat-students">
                <div className="text-2xl font-bold text-academic-blue">
                  {college.studentCount ? `${(college.studentCount / 1000).toFixed(1)}K+` : 'N/A'}
                </div>
                <div className="text-sm text-gray-600">Students</div>
              </div>
              <div className="text-center" data-testid="stat-type">
                <Badge variant="secondary" className="text-sm">
                  {college.type}
                </Badge>
                <div className="text-sm text-gray-600 mt-1">Institution Type</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation Tabs */}
        <Tabs defaultValue="overview" className="space-y-8 animate-fade-in-up" data-testid="college-tabs">
          <Card>
            <CardContent className="p-0">
              <TabsList className="grid w-full grid-cols-7 animate-scale-in">
                <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
                <TabsTrigger value="rankings" data-testid="tab-rankings">Rankings</TabsTrigger>
                <TabsTrigger value="faculties" data-testid="tab-faculties">Faculties</TabsTrigger>
                <TabsTrigger value="departments" data-testid="tab-departments">Departments</TabsTrigger>
                <TabsTrigger value="campus" data-testid="tab-campus">Campus</TabsTrigger>
                <TabsTrigger value="events" data-testid="tab-events">Events</TabsTrigger>
                {isAuthenticated && <TabsTrigger value="social" data-testid="tab-social">Student Hub</TabsTrigger>}
              </TabsList>
            </CardContent>
          </Card>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in-up">
            
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              
              <TabsContent value="overview" className="space-y-8">
                {/* NIRF Section */}
                <Card data-testid="nirf-section">
                  <CardHeader>
                    <CardTitle>NIRF Rankings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {currentRanking ? (
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold">Current Ranking (2024)</h3>
                            <p className="text-gray-600">Overall category ranking</p>
                          </div>
                          <div className="text-right">
                            <div className="text-3xl font-bold text-academic-blue">#{currentRanking.overallRank}</div>
                            <div className="text-sm text-gray-500">Score: {currentRanking.overallScore}</div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-600 mb-6">No current NIRF ranking available.</p>
                    )}
                    
                    <Button variant="outline" className="w-full" data-testid="button-view-rankings">
                      <i className="fas fa-chart-line mr-2"></i>
                      View Previous NIRF Rankings (Last 10 Years)
                    </Button>
                  </CardContent>
                </Card>

                {/* About Section */}
                <Card data-testid="about-section">
                  <CardHeader>
                    <CardTitle>About {college.shortName || college.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {college.description ? (
                      <p className="text-gray-700 leading-relaxed">{college.description}</p>
                    ) : (
                      <p className="text-gray-600">
                        {college.name} is a prestigious {college.type} institution located in {college.location}.
                        {college.establishedYear && ` Established in ${college.establishedYear}, it`} has been providing quality education and research opportunities.
                      </p>
                    )}
                    {college.website && (
                      <div className="mt-4">
                        <a 
                          href={college.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-academic-blue hover:text-deep-blue font-medium"
                          data-testid="link-website"
                        >
                          <i className="fas fa-external-link-alt mr-2"></i>
                          Visit Official Website
                        </a>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="departments" className="space-y-6">
                <Card data-testid="departments-section">
                  <CardHeader>
                    <CardTitle>Academic Departments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {departments?.map((department) => (
                        <DepartmentCard key={department.id} department={department} className="animate-fade-in-up" />
                      ))}
                      {(!departments || departments.length === 0) && (
                        <div className="col-span-2 text-center py-8 text-gray-600">
                          No department information available.
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="campus">
                <InfrastructureGallery collegeId={id!} />
              </TabsContent>

              <TabsContent value="events" className="space-y-6">
                <Card data-testid="events-section">
                  <CardHeader>
                    <CardTitle>Events & Festivals</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {events?.map((event) => (
                        <div key={event.id} className="border border-gray-200 rounded-lg p-4 animate-fade-in-up" data-testid={`event-${event.id}`}>
                          <div className="flex items-start space-x-4">
                            {event.imageUrl && (
                              <img 
                                src={event.imageUrl} 
                                alt={event.name}
                                className="w-16 h-16 object-cover rounded-lg"
                              />
                            )}
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900">{event.name}</h3>
                              <Badge variant="outline" className="mb-2">{event.type}</Badge>
                              {event.description && (
                                <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                              )}
                              {(event.startDate || event.endDate) && (
                                <p className="text-xs text-gray-500">
                                  {event.startDate && new Date(event.startDate).toLocaleDateString()}
                                  {event.endDate && ` - ${new Date(event.endDate).toLocaleDateString()}`}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                      {(!events || events.length === 0) && (
                        <div className="text-center py-8 text-gray-600">
                          No events information available.
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="faculties">
                <FacultyDirectory collegeId={id!} />
              </TabsContent>

              {isAuthenticated && (
                <TabsContent value="social">
                  <StudentHub collegeId={id!} />
                </TabsContent>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              
              {/* Quick Stats */}
              <Card data-testid="quick-stats">
                <CardHeader>
                  <CardTitle>Quick Facts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium">{college.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-medium">{college.city}, {college.state}</span>
                  </div>
                  {college.establishedYear && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Established:</span>
                      <span className="font-medium">{college.establishedYear}</span>
                    </div>
                  )}
                  {college.studentCount && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Students:</span>
                      <span className="font-medium">{college.studentCount.toLocaleString()}</span>
                    </div>
                  )}
                  {college.facultyCount && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Faculty:</span>
                      <span className="font-medium">{college.facultyCount}</span>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Top Recruiters */}
              <Card data-testid="recruiters-section">
                <CardHeader>
                  <CardTitle>Top Recruiters</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    {recruiters?.slice(0, 6).map((recruiter) => (
                      <div 
                        key={recruiter.id} 
                        className="border border-gray-200 rounded-lg p-3 flex items-center justify-center h-16"
                        data-testid={`recruiter-${recruiter.company.id}`}
                      >
                        {recruiter.company.logoUrl ? (
                          <img 
                            src={recruiter.company.logoUrl} 
                            alt={recruiter.company.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        ) : (
                          <span className="text-xs font-semibold text-gray-600 text-center">
                            {recruiter.company.name}
                          </span>
                        )}
                      </div>
                    ))}
                    {(!recruiters || recruiters.length === 0) && (
                      <div className="col-span-3 text-center text-gray-600 py-4">
                        No recruiter information available.
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Student Login CTA */}
              {!isAuthenticated && (
                <Card data-testid="login-cta">
                  <CardHeader>
                    <CardTitle>Student Hub</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-4">
                      <i className="fas fa-users text-3xl text-gray-400 mb-3"></i>
                      <p className="text-gray-600 mb-4">Connect with fellow students</p>
                      <Button 
                        className="w-full" 
                        onClick={() => window.location.href = '/api/login'}
                        data-testid="button-student-login"
                      >
                        <i className="fas fa-sign-in-alt mr-2"></i>
                        Login with College ID
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}
