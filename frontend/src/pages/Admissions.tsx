import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AdmissionTracker from '@/components/AdmissionTracker';
import '../animations.css';

export default function Admissions() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header */}
      <section className="relative overflow-hidden py-16 animate-gradient">
        <div className="absolute inset-0 animate-gradient bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 opacity-60 z-0" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-6 drop-shadow-lg animate-pop-in">
              Admission Tracker
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto animate-fade-in-up">
              Track important dates, cutoff trends, and get alerts for your admission process
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AdmissionTracker />
      </div>

      <Footer />
    </div>
  );
}
