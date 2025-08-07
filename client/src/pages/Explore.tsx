import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/Navbar";
import CollegeCard from "@/components/CollegeCard";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedState, setSelectedState] = useState("all");

  const { data: colleges, isLoading } = useQuery({
    queryKey: ['/api/colleges', { limit: 50 }],
  });

  const collegeTypes = ["IIT", "NIT", "IIIT", "Private", "Government", "Deemed"];
  const states = [
    "Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "West Bengal", 
    "Uttar Pradesh", "Rajasthan", "Gujarat", "Haryana", "Punjab"
  ];

  const filteredColleges = colleges?.filter(college => {
    const matchesSearch = !searchQuery || 
      college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      college.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = !selectedType || selectedType === "all" || college.type === selectedType;
    const matchesState = !selectedState || selectedState === "all" || college.state === selectedState;
    
    return matchesSearch && matchesType && matchesState;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header */}
      <section className="bg-white border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4" data-testid="explore-title">
              Explore Indian Colleges
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto" data-testid="explore-description">
              Discover and compare colleges across India with comprehensive information and insights
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <Card className="mb-8" data-testid="filters-section">
          <CardHeader>
            <CardTitle>Search & Filter Colleges</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <Input
                  type="text"
                  placeholder="Search colleges..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-search"
                />
              </div>
              
              <div>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger data-testid="select-type">
                    <SelectValue placeholder="College Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {collegeTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Select value={selectedState} onValueChange={setSelectedState}>
                  <SelectTrigger data-testid="select-state">
                    <SelectValue placeholder="State" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All States</SelectItem>
                    {states.map(state => (
                      <SelectItem key={state} value={state}>{state}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedType("all");
                    setSelectedState("all");
                  }}
                  className="w-full"
                  data-testid="button-clear-filters"
                >
                  Clear Filters
                </Button>
              </div>
            </div>
            
            {/* Active Filters */}
            {((selectedType && selectedType !== "all") || (selectedState && selectedState !== "all") || searchQuery) && (
              <div className="mt-4 flex flex-wrap gap-2" data-testid="active-filters">
                {searchQuery && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => setSearchQuery("")}>
                    Search: {searchQuery} ✕
                  </Badge>
                )}
                {selectedType && selectedType !== "all" && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedType("all")}>
                    Type: {selectedType} ✕
                  </Badge>
                )}
                {selectedState && selectedState !== "all" && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedState("all")}>
                    State: {selectedState} ✕
                  </Badge>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900" data-testid="results-title">
            {isLoading ? "Loading..." : `${filteredColleges?.length || 0} Colleges Found`}
          </h2>
          
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Sort by:</span>
            <Select defaultValue="name">
              <SelectTrigger className="w-40" data-testid="select-sort">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="ranking">NIRF Ranking</SelectItem>
                <SelectItem value="location">Location</SelectItem>
                <SelectItem value="type">Type</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* College Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-48 rounded-t-xl"></div>
                <div className="bg-white p-6 rounded-b-xl">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredColleges && filteredColleges.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="colleges-grid">
            {filteredColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12" data-testid="no-results">
            <div className="text-gray-400 mb-4">
              <i className="fas fa-search text-4xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No colleges found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search criteria or clear the filters to see all colleges.
            </p>
            <Button 
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedType("");
                setSelectedState("");
              }}
              data-testid="button-clear-all"
            >
              Clear All Filters
            </Button>
          </div>
        )}

        {/* Load More */}
        {filteredColleges && filteredColleges.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" data-testid="button-load-more">
              Load More Colleges
            </Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
