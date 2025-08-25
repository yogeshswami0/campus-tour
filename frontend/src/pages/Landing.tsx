import { useEffect } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import TopColleges from "@/components/TopColleges";
import Footer from "@/components/Footer";
import { GradientBackground } from "@/components/ui/gradient-background";
import { ParticleBackground } from "@/components/ui/floating-elements";
import { Hero3D } from "@/components/ui/hero-3d";
import { AnimatedCard } from "@/components/ui/animated-card";
import "../animations.css";

export default function Landing() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <GradientBackground variant="hero" animated={true}>
      <ParticleBackground />
      <Navbar />
      
      {/* Hero Section with 3D Elements */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden animate-gradient">
        <div className="absolute inset-0 z-0">
          <Hero3D />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent animate-pop-in"
              data-testid="hero-title"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Explore India's Top Colleges
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto backdrop-blur-sm animate-fade-in-up"
              data-testid="hero-description"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Discover comprehensive information, connect with students, and make informed decisions about your higher education journey.
            </motion.p>
            
            <motion.div 
              className="max-w-2xl mx-auto"
              data-testid="hero-search"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <SearchBar className="animate-scale-in" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Top Colleges Section */}
      <TopColleges />

      {/* Features Section */}
      <section className="py-16 bg-white/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12 animate-fade-in-up"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-testid="features-title">
              Why Choose Campus Tour?
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto" data-testid="features-description">
              Your complete guide to Indian higher education
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in-up">
            <AnimatedCard 
              className="text-center p-8 bg-white/20 backdrop-blur-md border-white/20" 
              data-testid="feature-nirf"
              delay={0.1}
              direction="up"
            >
              <motion.div 
                className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <i className="fas fa-trophy text-2xl"></i>
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-2">NIRF Rankings</h3>
              <p className="text-white/80">
                Access latest NIRF rankings and historical data for informed decisions
              </p>
            </AnimatedCard>

            <AnimatedCard 
              className="text-center p-8 bg-white/20 backdrop-blur-md border-white/20" 
              data-testid="feature-social"
              delay={0.2}
              direction="up"
            >
              <motion.div 
                className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ duration: 0.3 }}
              >
                <i className="fas fa-users text-2xl"></i>
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-2">Student Community</h3>
              <p className="text-white/80">
                Connect with current students and alumni from your target colleges
              </p>
            </AnimatedCard>

            <AnimatedCard 
              className="text-center p-8 bg-white/20 backdrop-blur-md border-white/20" 
              data-testid="feature-predictor"
              delay={0.3}
              direction="up"
            >
              <motion.div 
                className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                <i className="fas fa-calculator text-2xl"></i>
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-2">College Predictor</h3>
              <p className="text-white/80">
                Predict your admission chances based on JEE rank and preferences
              </p>
            </AnimatedCard>
          </div>
        </div>
      </section>

      <Footer />
    </GradientBackground>
  );
}
