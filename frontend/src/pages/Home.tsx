import { useAuth } from "@/hooks/useAuth";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import TopColleges from "@/components/TopColleges";
import Footer from "@/components/Footer";
import "../animations.css";
import { Link } from "wouter";
import { Atom, Search, Calculator, School, Award, MessageSquare } from "lucide-react";

export default function Home() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 animate-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-pop-in" data-testid="welcome-title">
              Discover India's Top Colleges
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto animate-fade-in-up" data-testid="welcome-description">
              Explore NIRF rankings, compare campuses, and find your perfect academic match with our comprehensive college discovery platform.
            </p>

            {/* Global Search Bar */}
            <div className="max-w-2xl mx-auto animate-scale-in" data-testid="home-search">
              <SearchBar />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-fade-in-up">

            {/* Explore Colleges */}
            <a href="/explore" className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow" data-testid="link-explore">
              <div className="text-center animate-pop-in">
                <Search className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="font-semibold text-gray-900">Explore Colleges</h3>
                <p className="text-sm text-gray-600 mt-2">Browse all colleges</p>
              </div>
            </a>

            {/* Predictor */}
            <a href="/predictor" className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow" data-testid="link-predictor">
              <div className="text-center animate-pop-in">
                <Calculator className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="font-semibold text-gray-900">College Predictor</h3>
                <p className="text-sm text-gray-600 mt-2">Find your match</p>
              </div>
            </a>

            {/* My College (if user logged in) */}
            {user?.collegeId && (
              <a href={`/college/${user.collegeId}`} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow" data-testid="link-my-college">
                <div className="text-center animate-pop-in">
                  <School className="w-8 h-8 text-blue-600 mb-4" />
                  <h3 className="font-semibold text-gray-900">My College</h3>
                  <p className="text-sm text-gray-600 mt-2">Visit your college page</p>
                </div>
              </a>
            )}

            {/* NIRF Rankings */}
            <a href="https://www.nirfindia.org/Rankings/2024/EngineeringRanking.html?utm_source=chatgpt.com" target="_blank" rel="noreferrer" className="block">
              <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-center animate-pop-in">
                  <Award className="w-8 h-8 text-blue-600 mb-4" />
                  <h3 className="font-semibold text-gray-900">NIRF Rankings</h3>
                  <p className="text-sm text-gray-600 mt-2">View Latest 2024 Engineering Rankings</p>
                </div>
              </div>
            </a>

            {/* Query Chat */}
            <Link to="/chatbot" className="block">
              <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="text-center animate-pop-in">
                  <MessageSquare className="w-8 h-8 text-green-600 mb-4" />
                  <h3 className="font-semibold text-gray-900">Query-chat</h3>
                  <p className="text-sm text-gray-600 mt-2">Ask anything about JOSAA, document and college</p>
                </div>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* Top Colleges */}
      <TopColleges />

      <Footer />
    </div>
  );
}
