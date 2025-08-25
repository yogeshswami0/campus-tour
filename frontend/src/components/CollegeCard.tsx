import { CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedCard } from "@/components/ui/animated-card";
import { motion } from "framer-motion";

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
    <AnimatedCard 
      className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300"
      onClick={handleCardClick}
      hover3d={true}
      scale={true}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-t-xl"
      >
        <img 
          src={college.bannerUrl || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"} 
          alt={`${college.name} Campus`}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
          data-testid="college-image"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        {college.nirfRank && (
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute top-4 left-4"
          >
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg" data-testid="nirf-rank-badge">
              NIRF #{college.nirfRank}
            </Badge>
          </motion.div>
        )}
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="absolute top-4 right-4"
        >
          <Badge variant="secondary" className="bg-white/90 text-gray-800 shadow-lg" data-testid="college-type-badge">
            {college.type}
          </Badge>
        </motion.div>
      </motion.div>
        <CardContent className="p-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-3"
          >
            <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-1" data-testid="college-name">
              {college.shortName || college.name}
            </h3>
            {college.shortName && college.name !== college.shortName && (
              <p className="text-sm text-gray-600" data-testid="college-full-name">
                {college.name}
              </p>
            )}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-2 mb-4"
          >
            <p className="text-gray-600 flex items-center" data-testid="college-location">
              <i className="fas fa-map-marker-alt mr-2 text-blue-500"></i>
              {college.city}, {college.state}
            </p>
            
            {college.establishedYear && (
              <p className="text-gray-600 flex items-center" data-testid="college-established">
                <i className="fas fa-calendar mr-2 text-purple-500"></i>
                Est. {college.establishedYear}
              </p>
            )}
            
            {college.studentCount && (
              <p className="text-gray-600 flex items-center" data-testid="college-students">
                <i className="fas fa-users mr-2 text-green-500"></i>
                {college.studentCount.toLocaleString()} Students
              </p>
            )}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-between"
          >
            {college.nirfScore ? (
              <div className="text-sm" data-testid="college-score">
                <span className="text-gray-500">NIRF Score: </span>
                <span className="font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{college.nirfScore}</span>
              </div>
            ) : (
              <div></div>
            )}
            
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-blue-600 hover:text-purple-600 font-medium group-hover:translate-x-1 transition-transform duration-300"
              data-testid="explore-button"
            >
              Explore <i className="fas fa-arrow-right ml-1 group-hover:translate-x-1 transition-transform duration-300"></i>
            </Button>
          </motion.div>
        </CardContent>
    </AnimatedCard>
  );
}
