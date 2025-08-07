import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface Faculty {
  id: string;
  name: string;
  position: string;
  department: string;
  email?: string;
  phone?: string;
  profileImageUrl?: string;
  bio?: string;
  qualifications?: string[];
  specializations?: string[];
  experience?: number;
}

interface FacultyDirectoryProps {
  collegeId: string;
}

export default function FacultyDirectory({ collegeId }: FacultyDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");

  const { data: faculties = [], isLoading, error } = useQuery({
    queryKey: ['/api/colleges', collegeId, 'faculties', { q: searchQuery, department: selectedDepartment }],
    enabled: !!collegeId,
  });

  const departments = [...new Set(faculties.map((faculty: Faculty) => faculty.department))].sort();

  if (error) {
    return (
      <Card data-testid="faculty-error">
        <CardContent className="p-6 text-center">
          <div className="text-red-600">
            <i className="fas fa-exclamation-triangle text-2xl mb-3"></i>
            <p>Unable to load faculty information. Please try again later.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="faculty-directory">
      <CardHeader>
        <CardTitle>Faculty Directory</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Search and Filter Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search faculty by name or position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="faculty-search"
            />
            <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>

          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger data-testid="department-filter">
              <SelectValue placeholder="Filter by department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Departments</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>{dept}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Faculty Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="faculty-loading">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <Skeleton className="w-16 h-16 rounded-full" />
                  <div className="flex-1">
                    <Skeleton className="h-5 w-32 mb-2" />
                    <Skeleton className="h-4 w-24 mb-1" />
                    <Skeleton className="h-3 w-40" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : faculties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="faculty-grid">
            {faculties.map((faculty: Faculty) => (
              <div 
                key={faculty.id} 
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                data-testid={`faculty-card-${faculty.id}`}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {faculty.profileImageUrl ? (
                      <img 
                        src={faculty.profileImageUrl} 
                        alt={faculty.name}
                        className="w-16 h-16 rounded-full object-cover"
                        data-testid="faculty-image"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center" data-testid="faculty-avatar">
                        <i className="fas fa-user text-gray-400 text-xl"></i>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 truncate" data-testid="faculty-name">
                      {faculty.name}
                    </h4>
                    <p className="text-sm text-gray-600 mb-1" data-testid="faculty-position">
                      {faculty.position}
                    </p>
                    <p className="text-sm text-academic-blue mb-2" data-testid="faculty-department">
                      {faculty.department}
                    </p>
                    
                    {faculty.email && (
                      <p className="text-xs text-gray-500 truncate" data-testid="faculty-email">
                        <i className="fas fa-envelope mr-1"></i>
                        {faculty.email}
                      </p>
                    )}
                    
                    {faculty.experience && (
                      <p className="text-xs text-gray-500 mt-1" data-testid="faculty-experience">
                        <i className="fas fa-briefcase mr-1"></i>
                        {faculty.experience} years experience
                      </p>
                    )}
                    
                    {faculty.specializations && faculty.specializations.length > 0 && (
                      <div className="mt-2">
                        <div className="flex flex-wrap gap-1">
                          {faculty.specializations.slice(0, 2).map((spec, index) => (
                            <span 
                              key={index}
                              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                              data-testid={`faculty-specialization-${index}`}
                            >
                              {spec}
                            </span>
                          ))}
                          {faculty.specializations.length > 2 && (
                            <span className="text-xs text-gray-500">
                              +{faculty.specializations.length - 2} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                {faculty.bio && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-sm text-gray-600 line-clamp-2" data-testid="faculty-bio">
                      {faculty.bio}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8" data-testid="no-faculty">
            <div className="text-gray-400 mb-4">
              <i className="fas fa-users text-4xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Faculty Found</h3>
            <p className="text-gray-600 mb-4">
              {searchQuery || selectedDepartment 
                ? "No faculty members match your search criteria." 
                : "Faculty information is not available for this college."}
            </p>
            {(searchQuery || selectedDepartment) && (
              <Button 
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDepartment("");
                }}
                data-testid="clear-faculty-filters"
              >
                Clear Filters
              </Button>
            )}
          </div>
        )}

        {faculties.length > 0 && (
          <div className="mt-6 text-center">
            <Button variant="outline" data-testid="view-all-faculty">
              <i className="fas fa-users mr-2"></i>
              View All Faculty ({faculties.length})
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
