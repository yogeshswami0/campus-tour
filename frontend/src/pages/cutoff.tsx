import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/PagesAnimated.css";

export default function Cutoff() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    if (searchQuery.trim()) {
      const url = `https://www.google.com/search?q=${encodeURIComponent(searchQuery + " cutoff")}`;
      window.open(url, "_blank");
    }
  };

  const officialLinks = [
    { name: "JoSAA (IIT/NIT/IIIT/GFTI)", url: "https://josaa.nic.in/" },
    { name: "CSAB (Special Rounds)", url: "https://csab.nic.in/" },
    { name: "State/Other Portals", url: "https://www.google.com/search?q=college+cutoff+portal" },
  ];

  return (
    <motion.div
      className="page-animated container mx-auto px-6 py-10 text-white"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="title-gradient mb-2">📈 Cutoff Analysis</h1>
      
      {/* Informative block */}
      <div className="a-card mt-4 p-6 bg-gray-900 text-gray-200">
        <h2 className="text-xl font-semibold mb-2">About Cutoffs</h2>
        <p className="mb-2">
          College cutoffs indicate the minimum rank or score required for admission to various courses in
          institutes. These ranks are usually based on national or state-level entrance exams like JEE, WBJEE, MHT-CET, etc.
        </p>
        <p className="mb-2">
          Cutoffs vary for different categories (GEN, OBC, SC, ST), branches, and years. They are influenced
          by the number of applicants, difficulty of the exam, and available seats.
        </p>
        <p>
          Always check official portals for the latest and accurate cutoff data. This page provides a
          quick search option and official links to help you find live cutoffs for your preferred colleges.
        </p>
      </div>

      <p className="subtitle-dim mt-6">
        Search for any college's latest cutoffs online or use the official portals below:
      </p>

      {/* Search bar */}
      <div className="mt-4">
        <input
          type="text"
          placeholder="Enter college name or state..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 rounded-md text-black"
        />
        <button
          onClick={handleSearch}
          className="ml-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-white"
        >
          Search
        </button>
      </div>

      {/* Official links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {officialLinks.map((link, idx) => (
          <div key={idx} className="a-card hover-tilt">
            <h3 className="text-lg font-semibold">{link.name}</h3>
            <a className="a-link mt-2 inline-block" href={link.url} target="_blank" rel="noreferrer">
              Visit Official Portal ↗
            </a>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
