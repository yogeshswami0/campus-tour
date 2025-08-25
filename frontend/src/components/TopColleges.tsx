import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface TopCollege {
  _id: string;
  id?: string;
  name: string;
  shortName?: string;
  location: string;
  establishedYear?: number;
  type: string;
  logoUrl?: string;
  bannerUrl?: string;
  nirfRank?: number;
  nirfScore?: string;
}

export default function TopColleges() {
  const { data: topColleges, isLoading, error } = useQuery({
    queryKey: ['/api/colleges/top', 10],
    queryFn: () => fetch('/api/colleges/top?limit=10').then(res => res.json()),
  });

  if (error) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="top-colleges-title">
              Top 10 NIRF Ranked Colleges 2024
            </h2>
            <div className="text-red-600 bg-red-50 border border-red-200 rounded-lg p-4 max-w-md mx-auto" data-testid="error-message">
              <i className="fas fa-exclamation-triangle mr-2"></i>
              Unable to load college rankings. Please try again later.
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white" data-testid="top-colleges-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="top-colleges-title">
            Top 10 NIRF Ranked Colleges 2024
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto" data-testid="top-colleges-description">
            Explore India's highest-ranked institutions based on latest NIRF rankings
          </p>
        </div>

        {/* Horizontal Scrollable Cards */}
        <div className="relative">
          <div className="flex space-x-6 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollBehavior: 'smooth' }} data-testid="colleges-carousel">
            {isLoading ? (
              // Loading skeletons
              [...Array(3)].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-80" data-testid={`college-skeleton-${i}`}>
                  <Card className="overflow-hidden">
                    <Skeleton className="w-full h-48" />
                    <CardContent className="p-6">
                      <Skeleton className="h-6 w-20 mb-3" />
                      <Skeleton className="h-6 w-full mb-2" />
                      <Skeleton className="h-4 w-3/4 mb-4" />
                      <div className="flex justify-between">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-20" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))
            ) : topColleges && topColleges.length > 0 ? (
              topColleges.map((college: TopCollege, index: number) => (
                <div 
                  key={college._id} 
                  className="flex-shrink-0 w-80 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => window.location.href = `/college/${college._id}`}
                  data-testid={`college-card-${index}`}
                >
                  <img 
                    src={college.bannerUrl || "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"} 
                    alt={`${college.name} Campus`}
                    className="w-full h-48 object-cover rounded-t-xl"
                    data-testid={`college-image-${index}`}
                  />
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge className="bg-blue-600 text-white" data-testid={`college-rank-${index}`}>
                        #{college.nirfRank || index + 1} NIRF Rank
                      </Badge>
                      {college.nirfScore && (
                        <span className="text-gray-500 text-sm" data-testid={`college-score-${index}`}>
                          Score: {college.nirfScore}
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2" data-testid={`college-name-${index}`}>
                      {college.shortName || college.name}
                    </h3>
                    <p className="text-gray-600 mb-4" data-testid={`college-location-${index}`}>
                      <i className="fas fa-map-marker-alt mr-1"></i>
                      {college.location}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500" data-testid={`college-established-${index}`}>
                        {college.establishedYear ? `Est. ${college.establishedYear}` : college.type}
                      </span>
                      <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-800 font-medium" data-testid={`college-explore-${index}`}>
                        Explore <i className="fas fa-arrow-right ml-1"></i>
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="w-full text-center py-12" data-testid="no-colleges">
                <div className="text-gray-400 mb-4">
                  <i className="fas fa-university text-4xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No College Rankings Available</h3>
                <p className="text-gray-600">
                  NIRF ranking data is currently unavailable. Please check back later.
                </p>
              </div>
            )}
          </div>
          
          {/* Navigation Arrows */}
          {topColleges && topColleges.length > 3 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white border border-gray-200 rounded-full shadow-lg hover:shadow-xl"
                onClick={() => {
                  const carousel = document.querySelector('[data-testid="colleges-carousel"]');
                  if (carousel) {
                    carousel.scrollBy({ left: -320, behavior: 'smooth' });
                  }
                }}
                data-testid="carousel-prev"
              >
                <i className="fas fa-chevron-left text-gray-600"></i>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white border border-gray-200 rounded-full shadow-lg hover:shadow-xl"
                onClick={() => {
                  const carousel = document.querySelector('[data-testid="colleges-carousel"]');
                  if (carousel) {
                    carousel.scrollBy({ left: 320, behavior: 'smooth' });
                  }
                }}
                data-testid="carousel-next"
              >
                <i className="fas fa-chevron-right text-gray-600"></i>
              </Button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
