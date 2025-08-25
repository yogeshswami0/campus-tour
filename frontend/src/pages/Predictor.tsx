import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useEffect } from "react";
import "../animations.css";

const predictorSchema = z.object({
  rank: z.number().min(1, "Rank must be greater than 0"),
  percentile: z.number().min(0).max(100),
  category: z.string().min(1, "Please select a category"),
  gender: z.string().min(1, "Please select gender"),
  collegeTypes: z.array(z.string()).min(1, "Select at least one college type"),
  regions: z.array(z.string()),
  branches: z.array(z.string()).min(1, "Select at least one branch"),
});

type PredictorForm = z.infer<typeof predictorSchema>;

interface PredictionResult {
  id: string;
  collegeName: string;
  branch: string;
  cutoffRank: number;
  userRank: number;
  status: 'safe' | 'moderate' | 'reach';
  nirfRank?: number;
  location: string;
}

export default function Predictor() {
  const [showResults, setShowResults] = useState(false);
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Confetti effect
  useEffect(() => {
    if (showResults) {
      const confettiRoot = document.getElementById("confetti-root");
      if (confettiRoot) {
        confettiRoot.innerHTML = "";
        for (let i = 0; i < 30; i++) {
          const confetti = document.createElement("div");
          confetti.className = "confetti-piece";
          confetti.style.left = Math.random() * 100 + "%";
          confetti.style.background = `hsl(${Math.random()*360}, 80%, 60%)`;
          confetti.style.animationDelay = `${Math.random() * 0.7}s`;
          confettiRoot.appendChild(confetti);
        }
        setTimeout(() => { if (confettiRoot) confettiRoot.innerHTML = ""; }, 3000);
      }
    }
  }, [showResults]);

  const form = useForm<PredictorForm>({
    resolver: zodResolver(predictorSchema),
    defaultValues: {
      rank: undefined,
      percentile: undefined,
      category: "",
      gender: "",
      collegeTypes: ["IIT", "NIT"],
      regions: [],
      branches: ["Computer Science"],
    },
  });

  const categories = ["General", "OBC-NCL", "SC", "ST", "EWS"];
  const collegeTypes = ["IIT", "NIT", "IIIT", "Private"];
  const regions = ["North India", "South India", "East India", "West India"];
  const branches = [
    "Computer Science", 
    "Electronics & Communication", 
    "Mechanical Engineering",
    "Civil Engineering",
    "Chemical Engineering",
    "Electrical Engineering"
  ];

  const onSubmit = async (data: PredictorForm) => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock prediction results
    const mockResults: PredictionResult[] = [
      {
        id: "1",
        collegeName: "IIT Delhi",
        branch: "Computer Science",
        cutoffRank: data.rank + 50,
        userRank: data.rank,
        status: 'safe',
        nirfRank: 1,
        location: "New Delhi"
      },
      {
        id: "2",
        collegeName: "IIT Bombay",
        branch: "Computer Science",
        cutoffRank: data.rank - 10,
        userRank: data.rank,
        status: 'moderate',
        nirfRank: 2,
        location: "Mumbai"
      },
      {
        id: "3",
        collegeName: "NIT Trichy",
        branch: "Computer Science",
        cutoffRank: data.rank + 200,
        userRank: data.rank,
        status: 'safe',
        nirfRank: 15,
        location: "Tiruchirappalli"
      },
      {
        id: "4",
        collegeName: "IIIT Hyderabad",
        branch: "Computer Science",
        cutoffRank: data.rank - 50,
        userRank: data.rank,
        status: 'reach',
        location: "Hyderabad"
      }
    ];
    
    setPredictions(mockResults);
    setShowResults(true);
    setIsLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'safe': return 'bg-green-100 text-green-800';
      case 'moderate': return 'bg-yellow-100 text-yellow-800';
      case 'reach': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'safe': return 'Safe Choice';
      case 'moderate': return 'Moderate';
      case 'reach': return 'Reach';
      default: return 'Unknown';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header */}
      <section className="relative overflow-hidden py-12 animate-gradient">
        <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 opacity-60 z-0" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 drop-shadow-lg animate-pop-in" data-testid="predictor-title">
            College Predictor Tool
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto animate-fade-in-up" data-testid="predictor-description">
            Find the best colleges and branches based on your JEE rank, percentile, and preferences
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showResults ? (
          <Card data-testid="predictor-form">
            <CardHeader>
              <CardTitle>Enter Your Details</CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Input Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="rank"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <i className="fas fa-trophy mr-2 text-golden"></i>
                            JEE Rank (AIR)
                          </FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="Enter your All India Rank" 
                              {...field}
                              onChange={(e) => field.onChange(parseInt(e.target.value) || undefined)}
                              data-testid="input-rank"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="percentile"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <i className="fas fa-percentage mr-2 text-golden"></i>
                            JEE Percentile
                          </FormLabel>
                          <FormControl>
                            <Input 
                              type="number" 
                              placeholder="Enter your percentile" 
                              step="0.01"
                              {...field}
                              onChange={(e) => field.onChange(parseFloat(e.target.value) || undefined)}
                              data-testid="input-percentile"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <i className="fas fa-users mr-2 text-golden"></i>
                            Category
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-category">
                                <SelectValue placeholder="Select category" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {categories.map(category => (
                                <SelectItem key={category} value={category}>{category}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            <i className="fas fa-venus-mars mr-2 text-golden"></i>
                            Gender
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-gender">
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Male">Male</SelectItem>
                              <SelectItem value="Female">Female</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Preferences Section */}
                  <div className="border-t border-gray-200 pt-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Preferences & Filters</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <FormField
                        control={form.control}
                        name="collegeTypes"
                        render={() => (
                          <FormItem>
                            <FormLabel>College Type</FormLabel>
                            <div className="space-y-2">
                              {collegeTypes.map((type) => (
                                <FormField
                                  key={type}
                                  control={form.control}
                                  name="collegeTypes"
                                  render={({ field }) => (
                                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value?.includes(type)}
                                          onCheckedChange={(checked) => {
                                            return checked
                                              ? field.onChange([...field.value, type])
                                              : field.onChange(field.value?.filter((value) => value !== type))
                                          }}
                                          data-testid={`checkbox-type-${type.toLowerCase()}`}
                                        />
                                      </FormControl>
                                      <FormLabel className="text-sm font-normal">
                                        {type}
                                      </FormLabel>
                                    </FormItem>
                                  )}
                                />
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="regions"
                        render={() => (
                          <FormItem>
                            <FormLabel>Preferred Region</FormLabel>
                            <div className="space-y-2">
                              {regions.map((region) => (
                                <FormField
                                  key={region}
                                  control={form.control}
                                  name="regions"
                                  render={({ field }) => (
                                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value?.includes(region)}
                                          onCheckedChange={(checked) => {
                                            return checked
                                              ? field.onChange([...field.value, region])
                                              : field.onChange(field.value?.filter((value) => value !== region))
                                          }}
                                          data-testid={`checkbox-region-${region.toLowerCase().replace(' ', '-')}`}
                                        />
                                      </FormControl>
                                      <FormLabel className="text-sm font-normal">
                                        {region}
                                      </FormLabel>
                                    </FormItem>
                                  )}
                                />
                              ))}
                            </div>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="branches"
                        render={() => (
                          <FormItem>
                            <FormLabel>Branch Preference</FormLabel>
                            <div className="space-y-2">
                              {branches.map((branch) => (
                                <FormField
                                  key={branch}
                                  control={form.control}
                                  name="branches"
                                  render={({ field }) => (
                                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value?.includes(branch)}
                                          onCheckedChange={(checked) => {
                                            return checked
                                              ? field.onChange([...field.value, branch])
                                              : field.onChange(field.value?.filter((value) => value !== branch))
                                          }}
                                          data-testid={`checkbox-branch-${branch.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                                        />
                                      </FormControl>
                                      <FormLabel className="text-sm font-normal">
                                        {branch}
                                      </FormLabel>
                                    </FormItem>
                                  )}
                                />
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="text-center pt-6">
                    <Button 
                      type="submit" 
                      size="lg"
                      disabled={isLoading}
                      data-testid="button-predict"
                    >
                      {isLoading ? (
                        <>
                          <i className="fas fa-spinner fa-spin mr-2"></i>
                          Predicting...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-search mr-2"></i>
                          Predict My Colleges
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6 relative">
            {/* Confetti Animation */}
            <div className="absolute inset-0 pointer-events-none z-20" id="confetti-root"></div>
            {/* Results Header */}
            <Card data-testid="results-header">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Predicted Colleges & Branches</CardTitle>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowResults(false)}
                    data-testid="button-new-prediction"
                  >
                    New Prediction
                  </Button>
                </div>
              </CardHeader>
            </Card>

            {/* Results List */}
            <div className="space-y-4" data-testid="predictions-list">
              {predictions.map((prediction, idx) => (
                <Card key={prediction.id} className="hover:shadow-lg transition-shadow animate-pop-in" style={{ animationDelay: `${idx * 100}ms` }} data-testid={`prediction-${prediction.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">
                            {prediction.collegeName} - {prediction.branch}
                          </h3>
                          {prediction.nirfRank && (
                            <Badge variant="outline">
                              NIRF #{prediction.nirfRank}
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 mb-2">
                          <i className="fas fa-map-marker-alt mr-1"></i>
                          {prediction.location}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>Cutoff Rank: {prediction.cutoffRank}</span>
                          <span>Your Rank: {prediction.userRank}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end space-y-2">
                        <Badge className={getStatusColor(prediction.status)}>
                          {getStatusText(prediction.status)}
                        </Badge>
                        <Button variant="outline" size="sm" data-testid={`button-view-details-${prediction.id}`}>
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Additional Info */}
            <Card data-testid="prediction-info">
              <CardContent className="p-6">
                <div className="text-center text-gray-600">
                  <p className="mb-2">
                    <i className="fas fa-info-circle mr-2 text-academic-blue"></i>
                    Predictions are based on previous year cutoffs and trends. Actual cutoffs may vary.
                  </p>
                  <div className="flex justify-center space-x-6 text-sm">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                      <span>Safe Choice</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                      <span>Moderate</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                      <span>Reach</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
