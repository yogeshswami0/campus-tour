import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Department {
  id: string;
  name: string;
  shortName?: string;
  description?: string;
  headOfDepartment?: string;
  studentCount?: number;
  facultyCount?: number;
}

interface PlacementStats {
  id: string;
  year: number;
  totalStudents?: number;
  placedStudents?: number;
  placementRate?: string;
  averagePackage?: string;
  medianPackage?: string;
  highestPackage?: string;
  lowestPackage?: string;
}

interface DepartmentCardProps {
  department: Department;
}

export default function DepartmentCard({ department }: DepartmentCardProps) {
  const { data: placementStats = [] } = useQuery({
    queryKey: ['/api/departments', department.id, 'placements'],
    enabled: !!department.id,
  });

  const latestStats = placementStats[0] as PlacementStats | undefined;

  const formatCurrency = (amount: string | undefined) => {
    if (!amount) return 'N/A';
    const num = parseFloat(amount);
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)}Cr`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
    return `₹${num.toLocaleString()}`;
  };

  return (
    <Card className="hover:shadow-md transition-shadow" data-testid={`department-card-${department.id}`}>
      <CardContent className="p-4">
        <div className="mb-3">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-gray-900 text-lg" data-testid="department-name">
              {department.shortName || department.name}
            </h3>
            {department.studentCount && (
              <Badge variant="outline" data-testid="student-count">
                {department.studentCount} Students
              </Badge>
            )}
          </div>
          
          {department.shortName && department.name !== department.shortName && (
            <p className="text-sm text-gray-600 mb-2" data-testid="department-full-name">
              {department.name}
            </p>
          )}
          
          {department.headOfDepartment && (
            <p className="text-sm text-gray-600" data-testid="department-hod">
              <i className="fas fa-user-tie mr-1"></i>
              HOD: {department.headOfDepartment}
            </p>
          )}
        </div>

        {department.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2" data-testid="department-description">
            {department.description}
          </p>
        )}

        {/* Placement Statistics */}
        {latestStats ? (
          <div className="bg-gray-50 rounded-lg p-3 mb-4" data-testid="placement-stats">
            <h4 className="font-medium text-gray-900 mb-2">
              Placement Stats ({latestStats.year})
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {latestStats.placementRate && (
                <div data-testid="placement-rate">
                  <span className="text-gray-500">Placement Rate:</span>
                  <span className="font-medium text-green-600 ml-1">{latestStats.placementRate}%</span>
                </div>
              )}
              {latestStats.averagePackage && (
                <div data-testid="average-package">
                  <span className="text-gray-500">Average:</span>
                  <span className="font-medium text-academic-blue ml-1">
                    {formatCurrency(latestStats.averagePackage)}
                  </span>
                </div>
              )}
              {latestStats.highestPackage && (
                <div data-testid="highest-package">
                  <span className="text-gray-500">Highest:</span>
                  <span className="font-medium text-green-600 ml-1">
                    {formatCurrency(latestStats.highestPackage)}
                  </span>
                </div>
              )}
              {latestStats.medianPackage && (
                <div data-testid="median-package">
                  <span className="text-gray-500">Median:</span>
                  <span className="font-medium text-gray-700 ml-1">
                    {formatCurrency(latestStats.medianPackage)}
                  </span>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-gray-50 rounded-lg p-3 mb-4" data-testid="no-placement-stats">
            <p className="text-sm text-gray-500 text-center">
              Placement statistics not available
            </p>
          </div>
        )}

        <div className="flex items-center justify-between">
          {department.facultyCount && (
            <span className="text-sm text-gray-500" data-testid="faculty-count">
              <i className="fas fa-users mr-1"></i>
              {department.facultyCount} Faculty
            </span>
          )}
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-academic-blue hover:text-deep-blue font-medium"
            data-testid="view-placement-stats"
          >
            View Stats <i className="fas fa-chart-bar ml-1"></i>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
