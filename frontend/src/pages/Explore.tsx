// import { useState } from "react";
// import { useQuery } from "@tanstack/react-query";
// import Navbar from "@/components/Navbar";
// import CollegeCard from "@/components/CollegeCard";
// import Footer from "@/components/Footer";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Badge } from "@/components/ui/badge";
// import "../animations.css";


// export default function Explore() {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedType, setSelectedType] = useState("all");
//   const [selectedState, setSelectedState] = useState("all");

//   const { data: colleges, isLoading } = useQuery({
//     queryKey: ['/api/colleges', { limit: 50 }],
//   });

//   const collegeTypes = ["IIT", "NIT", "IIIT", "Private", "Government", "Deemed"];
//   const states = [
//     "Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "West Bengal", 
//     "Uttar Pradesh", "Rajasthan", "Gujarat", "Haryana", "Punjab"
//   ];

//   const filteredColleges = colleges?.filter(college => {
//     const matchesSearch = !searchQuery || 
//       college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       college.location.toLowerCase().includes(searchQuery.toLowerCase());
    
//     const matchesType = !selectedType || selectedType === "all" || college.type === selectedType;
//     const matchesState = !selectedState || selectedState === "all" || college.state === selectedState;
    
//     return matchesSearch && matchesType && matchesState;
//   });

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />
//       {/* Animated Gradient Header */}
//       <section className="relative overflow-hidden py-12 animate-gradient">
//         <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 opacity-60 z-0" />
//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
//           <div className="text-center">
//             <h1 className="text-4xl font-bold text-gray-900 mb-4 drop-shadow-lg animate-pop-in" data-testid="explore-title">
//               Explore Indian Colleges
//             </h1>
//             <p className="text-lg text-gray-700 max-w-2xl mx-auto animate-fade-in-up" data-testid="explore-description">
//               Discover and compare colleges across India with comprehensive information and insights
//             </p>
//           </div>
//         </div>
//       </section>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Filters */}
//         <Card className="mb-8 transition-shadow duration-300 hover:shadow-2xl hover:border-pink-400" data-testid="filters-section">
//           <CardHeader>
//             <CardTitle>Search & Filter Colleges</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//               <div>
//                 <Input
//                   type="text"
//                   placeholder="Search colleges..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   data-testid="input-search"
//                 />
//               </div>
              
//               <div>
//                 <Select value={selectedType} onValueChange={setSelectedType}>
//                   <SelectTrigger data-testid="select-type">
//                     <SelectValue placeholder="College Type" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">All Types</SelectItem>
//                     {collegeTypes.map(type => (
//                       <SelectItem key={type} value={type}>{type}</SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
              
//               <div>
//                 <Select value={selectedState} onValueChange={setSelectedState}>
//                   <SelectTrigger data-testid="select-state">
//                     <SelectValue placeholder="State" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">All States</SelectItem>
//                     {states.map(state => (
//                       <SelectItem key={state} value={state}>{state}</SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
              
//               <div>
//                 <Button 
//                   variant="outline" 
//                   onClick={() => {
//                     setSearchQuery("");
//                     setSelectedType("all");
//                     setSelectedState("all");
//                   }}
//                   className="w-full transition-colors duration-300 hover:bg-gradient-to-r hover:from-pink-200 hover:to-blue-200"
//                   data-testid="button-clear-filters"
//                 >
//                   Clear Filters
//                 </Button>
//               </div>
//             </div>
            
//             {/* Active Filters */}
//             {((selectedType && selectedType !== "all") || (selectedState && selectedState !== "all") || searchQuery) && (
//               <div className="mt-4 flex flex-wrap gap-2" data-testid="active-filters">
//                 {searchQuery && (
//                   <Badge variant="secondary" className="cursor-pointer" onClick={() => setSearchQuery("")}>
//                     Search: {searchQuery} ✕
//                   </Badge>
//                 )}
//                 {selectedType && selectedType !== "all" && (
//                   <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedType("all")}>
//                     Type: {selectedType} ✕
//                   </Badge>
//                 )}
//                 {selectedState && selectedState !== "all" && (
//                   <Badge variant="secondary" className="cursor-pointer" onClick={() => setSelectedState("all")}>
//                     State: {selectedState} ✕
//                   </Badge>
//                 )}
//               </div>
//             )}
//           </CardContent>
//         </Card>

//         {/* Results */}
//         <div className="mb-6 flex items-center justify-between">
//           <h2 className="text-2xl font-bold text-gray-900" data-testid="results-title">
//             {isLoading ? "Loading..." : `${filteredColleges?.length || 0} Colleges Found`}
//           </h2>
          
//           <div className="flex items-center space-x-4">
//             <span className="text-sm text-gray-600">Sort by:</span>
//             <Select defaultValue="name">
//               <SelectTrigger className="w-40" data-testid="select-sort">
//                 <SelectValue />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="name">Name</SelectItem>
//                 <SelectItem value="ranking">NIRF Ranking</SelectItem>
//                 <SelectItem value="location">Location</SelectItem>
//                 <SelectItem value="type">Type</SelectItem>
//               </SelectContent>
//             </Select>
//           </div>
//         </div>

//         {/* College Grid */}
//         {isLoading ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {[...Array(6)].map((_, i) => (
//               <div key={i} className="animate-pulse">
//                 <div className="bg-gray-200 h-48 rounded-t-xl"></div>
//                 <div className="bg-white p-6 rounded-b-xl">
//                   <div className="h-4 bg-gray-200 rounded mb-2"></div>
//                   <div className="h-3 bg-gray-200 rounded mb-4"></div>
//                   <div className="h-8 bg-gray-200 rounded"></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : filteredColleges && filteredColleges.length > 0 ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="colleges-grid">
//             {filteredColleges.map((college, idx) => (
//               <div key={college.id} className="animate-fade-in-up" style={{ animationDelay: `${idx * 80}ms` }}>
//                 <CollegeCard college={college} />
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-12" data-testid="no-results">
//             <div className="text-gray-400 mb-4">
//               <i className="fas fa-search text-4xl"></i>
//             </div>
//             <h3 className="text-xl font-semibold text-gray-900 mb-2">No colleges found</h3>
//             <p className="text-gray-600 mb-4">
//               Try adjusting your search criteria or clear the filters to see all colleges.
//             </p>
//             <Button 
//               variant="outline"
//               onClick={() => {
//                 setSearchQuery("");
//                 setSelectedType("");
//                 setSelectedState("");
//               }}
//               data-testid="button-clear-all"
//             >
//               Clear All Filters
//             </Button>
//           </div>
//         )}

//         {/* Load More */}
//         {filteredColleges && filteredColleges.length > 0 && (
//           <div className="text-center mt-12">
//             <Button variant="outline" size="lg" data-testid="button-load-more">
//               Load More Colleges
//             </Button>
//           </div>
//         )}
//       </div>

//       <Footer />
//     </div>
//   );
// }
















































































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
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Grid, List, MapPin, Trophy, Users, Building } from "lucide-react";
import "../animations.css";

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedState, setSelectedState] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [nirfRange, setNirfRange] = useState([1, 100]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const { data: colleges, isLoading } = useQuery({
    queryKey: ['/api/colleges', { limit: 100 }],
  });

  const collegeTypes = ["IIT", "NIT", "IIIT", "Private", "Government", "Deemed", "Central"];
  const states = [
    "Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "West Bengal", 
    "Uttar Pradesh", "Rajasthan", "Gujarat", "Haryana", "Punjab",
    "Telangana", "Andhra Pradesh", "Kerala", "Madhya Pradesh", "Bihar"
  ];
  const regions = [
    { value: "north", label: "North India" },
    { value: "south", label: "South India" },
    { value: "east", label: "East India" },
    { value: "west", label: "West India" },
    { value: "central", label: "Central India" }
  ];
  const categories = ["General", "OBC-NCL", "SC", "ST", "EWS"];

  const filteredColleges = colleges?.filter(college => {
    const matchesSearch = !searchQuery || 
      college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      college.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      college.shortName?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = !selectedType || selectedType === "all" || college.type === selectedType;
    const matchesState = !selectedState || selectedState === "all" || college.state === selectedState;
    const matchesNirf = !college.nirfRank || (college.nirfRank >= nirfRange[0] && college.nirfRank <= nirfRange[1]);
    
    return matchesSearch && matchesType && matchesState && matchesNirf;
  });

  const sortedColleges = filteredColleges?.sort((a, b) => {
    switch (sortBy) {
      case "nirf":
        return (a.nirfRank || 999) - (b.nirfRank || 999);
      case "name":
        return a.name.localeCompare(b.name);
      case "location":
        return a.location.localeCompare(b.location);
      case "type":
        return a.type.localeCompare(b.type);
      default:
        return 0;
    }
  });

  const getRegionFromState = (state: string) => {
    const northStates = ["Delhi", "Haryana", "Punjab", "Uttar Pradesh", "Uttarakhand", "Himachal Pradesh", "Jammu & Kashmir"];
    const southStates = ["Karnataka", "Tamil Nadu", "Kerala", "Andhra Pradesh", "Telangana"];
    const eastStates = ["West Bengal", "Bihar", "Jharkhand", "Odisha", "Assam"];
    const westStates = ["Maharashtra", "Gujarat", "Rajasthan", "Goa"];
    const centralStates = ["Madhya Pradesh", "Chhattisgarh"];

    if (northStates.includes(state)) return "north";
    if (southStates.includes(state)) return "south";
    if (eastStates.includes(state)) return "east";
    if (westStates.includes(state)) return "west";
    if (centralStates.includes(state)) return "central";
    return "other";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Enhanced Header */}
      <section className="relative overflow-hidden py-16 animate-gradient">
        <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 opacity-60 z-0" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6 drop-shadow-lg animate-pop-in" data-testid="explore-title">
              Explore Indian Colleges
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto animate-fade-in-up mb-8" data-testid="explore-description">
              Discover and compare colleges across India with comprehensive information, rankings, and student insights
            </p>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-in-up">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4">
                <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Colleges</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4">
                <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">25+</div>
                <div className="text-sm text-gray-600">States</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4">
                <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">50K+</div>
                <div className="text-sm text-gray-600">Students</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4">
                <Building className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">100+</div>
                <div className="text-sm text-gray-600">Recruiters</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Filters */}
        <Card className="mb-8 transition-shadow duration-300 hover:shadow-2xl" data-testid="filters-section">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <i className="fas fa-filter text-blue-600"></i>
              Advanced Search & Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic">Basic Filters</TabsTrigger>
                <TabsTrigger value="advanced">Advanced Filters</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
              </TabsList>

              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <Input
                      type="text"
                      placeholder="Search colleges..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      data-testid="input-search"
                      className="w-full"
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
                        setNirfRange([1, 100]);
                      }}
                      className="w-full"
                      data-testid="button-clear-filters"
                    >
                      Clear Filters
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="advanced" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">NIRF Ranking Range</label>
                    <div className="px-4">
                      <Slider
                        value={nirfRange}
                        onValueChange={setNirfRange}
                        max={100}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-gray-600 mt-2">
                        <span>#{nirfRange[0]}</span>
                        <span>#{nirfRange[1]}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Region</label>
                    <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Region" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Regions</SelectItem>
                        {regions.map(region => (
                          <SelectItem key={region.value} value={region.value}>
                            {region.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Sort By</label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="name">Name (A-Z)</SelectItem>
                        <SelectItem value="nirf">NIRF Ranking</SelectItem>
                        <SelectItem value="location">Location</SelectItem>
                        <SelectItem value="type">Type</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="preferences" className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Categories (for cutoff analysis)</label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={category}
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedCategories([...selectedCategories, category]);
                            } else {
                              setSelectedCategories(selectedCategories.filter(c => c !== category));
                            }
                          }}
                        />
                        <label htmlFor={category} className="text-sm">{category}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            {/* Active Filters */}
            {((selectedType && selectedType !== "all") || (selectedState && selectedState !== "all") || searchQuery || nirfRange[0] !== 1 || nirfRange[1] !== 100) && (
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
                {(nirfRange[0] !== 1 || nirfRange[1] !== 100) && (
                  <Badge variant="secondary" className="cursor-pointer" onClick={() => setNirfRange([1, 100])}>
                    NIRF: #{nirfRange[0]}-#{nirfRange[1]} ✕
                  </Badge>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Results Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900" data-testid="results-title">
              {isLoading ? "Loading..." : `${sortedColleges?.length || 0} Colleges Found`}
            </h2>
            {sortedColleges && sortedColleges.length > 0 && (
              <p className="text-gray-600 mt-1">
                Showing results sorted by {sortBy === "nirf" ? "NIRF ranking" : sortBy}
              </p>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-white rounded-lg p-1 border">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="h-8 w-8 p-0"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="h-8 w-8 p-0"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* College Grid/List */}
        {isLoading ? (
          <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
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
        ) : sortedColleges && sortedColleges.length > 0 ? (
          <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`} data-testid="colleges-grid">
            {sortedColleges.map((college, idx) => (
              <div key={college.id} className="animate-fade-in-up" style={{ animationDelay: `${idx * 50}ms` }}>
                <CollegeCard college={college} viewMode={viewMode} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12" data-testid="no-results">
            <div className="text-gray-400 mb-4">
              <i className="fas fa-search text-6xl"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No colleges found</h3>
            <p className="text-gray-600 mb-4 max-w-md mx-auto">
              Try adjusting your search criteria or clear the filters to see all available colleges.
            </p>
            <Button 
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedType("all");
                setSelectedState("all");
                setNirfRange([1, 100]);
              }}
              data-testid="button-clear-all"
            >
              Clear All Filters
            </Button>
          </div>
        )}

        {/* Load More */}
        {sortedColleges && sortedColleges.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" data-testid="button-load-more">
              <i className="fas fa-plus mr-2"></i>
              Load More Colleges
            </Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
