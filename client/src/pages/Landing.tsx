import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import TopColleges from "@/components/TopColleges";
import Footer from "@/components/Footer";

export default function Landing() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-academic-blue to-deep-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="hero-title">
              Explore India's Top Colleges
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto" data-testid="hero-description">
              Discover comprehensive information, connect with students, and make informed decisions about your higher education journey.
            </p>
            
            {/* Global Search Bar */}
            <div className="max-w-2xl mx-auto" data-testid="hero-search">
              <SearchBar />
            </div>
          </div>
        </div>
      </section>

      {/* Top Colleges Section */}
      <TopColleges />

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="features-title">
              Why Choose Campus Tour?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto" data-testid="features-description">
              Your complete guide to Indian higher education
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6" data-testid="feature-nirf">
              <div className="w-16 h-16 bg-academic-blue text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-trophy text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">NIRF Rankings</h3>
              <p className="text-gray-600">
                Access latest NIRF rankings and historical data for informed decisions
              </p>
            </div>

            <div className="text-center p-6" data-testid="feature-social">
              <div className="w-16 h-16 bg-academic-blue text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Student Community</h3>
              <p className="text-gray-600">
                Connect with current students and alumni from your target colleges
              </p>
            </div>

            <div className="text-center p-6" data-testid="feature-predictor">
              <div className="w-16 h-16 bg-academic-blue text-white rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-calculator text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">College Predictor</h3>
              <p className="text-gray-600">
                Predict your admission chances based on JEE rank and preferences
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
