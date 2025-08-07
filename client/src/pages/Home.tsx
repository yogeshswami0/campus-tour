import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import TopColleges from "@/components/TopColleges";
import Footer from "@/components/Footer";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-academic-blue to-deep-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="welcome-title">
              Welcome back, {user?.firstName || 'Student'}!
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto" data-testid="welcome-description">
              Continue exploring colleges and connecting with your academic community.
            </p>
            
            {/* Global Search Bar */}
            <div className="max-w-2xl mx-auto" data-testid="home-search">
              <SearchBar />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <a href="/explore" className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow" data-testid="link-explore">
              <div className="text-center">
                <i className="fas fa-search text-3xl text-academic-blue mb-4"></i>
                <h3 className="font-semibold text-gray-900">Explore Colleges</h3>
                <p className="text-sm text-gray-600 mt-2">Browse all colleges</p>
              </div>
            </a>
            
            <a href="/predictor" className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow" data-testid="link-predictor">
              <div className="text-center">
                <i className="fas fa-calculator text-3xl text-academic-blue mb-4"></i>
                <h3 className="font-semibold text-gray-900">College Predictor</h3>
                <p className="text-sm text-gray-600 mt-2">Find your match</p>
              </div>
            </a>
            
            {user?.collegeId && (
              <a href={`/college/${user.collegeId}`} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow" data-testid="link-my-college">
                <div className="text-center">
                  <i className="fas fa-university text-3xl text-academic-blue mb-4"></i>
                  <h3 className="font-semibold text-gray-900">My College</h3>
                  <p className="text-sm text-gray-600 mt-2">Visit your college page</p>
                </div>
              </a>
            )}
            
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer" data-testid="card-rankings">
              <div className="text-center">
                <i className="fas fa-trophy text-3xl text-academic-blue mb-4"></i>
                <h3 className="font-semibold text-gray-900">NIRF Rankings</h3>
                <p className="text-sm text-gray-600 mt-2">Latest rankings</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Colleges Section */}
      <TopColleges />

      <Footer />
    </div>
  );
}
