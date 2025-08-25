import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminPanel from '@/components/AdminPanel';
import "../animations.css";

export default function Admin() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <AdminPanel isAdmin={true} />
      <Footer />
    </div>
  );
}
