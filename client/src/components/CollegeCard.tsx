import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface College {
  id: string;
  name: string;
  shortName?: string;
  location: string;
  state: string;
  city: string;
  establishedYear?: number;
  type: string;
  logoUrl?: string;
  bannerUrl?: string;
  studentCount?: number;
  nirfRank?: number;
  nirfScore?: string;
}

interface CollegeCardProps {
  college: College;
}

export default function CollegeCard({ college }: CollegeCardProps) {
  const handleCardClick = () => {
    window.location.href = `/college/${college.id}`;
  };

  return (
    <Card 
      className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
      onClick={handleCardClick}
      data-testid={`college-card-${college.id}`}
    >
      <div className="relative">
        <img 
          src={college.bannerUrl || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"} 
          alt={`${college.name} Campus`}
          className="w-full h-48 object-cover"
          data-testid="college-image"
        />
        {college.nirfRank && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-academic-blue text-white" data-testid="nirf-rank-badge">
              NIRF #{college.nirfRank}
            </Badge>
          </div>
        )}
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" data-testid="college-type-badge">
            {college.type}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-gray-900 mb-1" data-testid="college-name">
            {college.shortName || college.name}
          </h3>
          {college.shortName && college.name !== college.shortName && (
            <p className="text-sm text-gray-600" data-testid="college-full-name">
              {college.name}
            </p>
          )}
        </div>
        
        <div className="space-y-2 mb-4">
          <p className="text-gray-600 flex items-center" data-testid="college-location">
            <i className="fas fa-map-marker-alt mr-2 text-gray-400"></i>
            {college.city}, {college.state}
          </p>
          
          {college.establishedYear && (
            <p className="text-gray-600 flex items-center" data-testid="college-established">
              <i className="fas fa-calendar mr-2 text-gray-400"></i>
              Est. {college.establishedYear}
            </p>
          )}
          
          {college.studentCount && (
            <p className="text-gray-600 flex items-center" data-testid="college-students">
              <i className="fas fa-users mr-2 text-gray-400"></i>
              {college.studentCount.toLocaleString()} Students
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          {college.nirfScore ? (
            <div className="text-sm" data-testid="college-score">
              <span className="text-gray-500">NIRF Score: </span>
              <span className="font-semibold text-academic-blue">{college.nirfScore}</span>
            </div>
          ) : (
            <div></div>
          )}
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-academic-blue hover:text-deep-blue font-medium"
            data-testid="explore-button"
          >
            Explore <i className="fas fa-arrow-right ml-1"></i>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
