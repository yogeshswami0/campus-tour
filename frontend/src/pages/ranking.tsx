import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/PagesAnimated.css";

type College = {
  rank: number;
  name: string;
  link: string;
};

export default function Ranking() {
  const [search, setSearch] = useState("");
  const [nirfSearch, setNirfSearch] = useState("");

  const handleSearch = () => {
    if (search.trim() !== "") {
      const query = encodeURIComponent(`${search} NIRF ranking`);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }
  };

  const handleNirfSearch = () => {
    if (nirfSearch.trim() !== "") {
      const query = encodeURIComponent(`${nirfSearch} site:nirfindia.org`);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }
  };

  const topColleges: College[] = [
    { rank: 1, name: 'IIT Madras', link: 'https://www.iitm.ac.in/' },
    { rank: 2, name: 'IIT Delhi', link: 'https://www.iitd.ac.in/' },
    { rank: 3, name: 'IIT Bombay', link: 'https://www.iitb.ac.in/' },
    { rank: 4, name: 'IIT Kanpur', link: 'https://www.iitk.ac.in/' },
    { rank: 5, name: 'IIT Kharagpur', link: 'https://www.iitkgp.ac.in/' },
    { rank: 6, name: 'IIT Roorkee', link: 'https://www.iitr.ac.in/' },
    { rank: 7, name: 'IIT Guwahati', link: 'https://www.iitg.ac.in/' },
    { rank: 8, name: 'IIT Hyderabad', link: 'https://www.iith.ac.in/' },
    { rank: 9, name: 'IIT BHU Varanasi', link: 'https://www.iitbhu.ac.in/' },
    { rank: 10, name: 'IIT Indore', link: 'https://www.iiti.ac.in/' },
  ];

  return (
    <motion.div
      className="page-animated container mx-auto px-6 py-10 text-white"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="title-gradient mb-2">🏆 Top NIRF 2024 Engineering Colleges</h1>
      <p className="subtitle-dim mb-6">
        Search for any Indian college to view its latest NIRF ranking, or browse the top 10 colleges with official links.
      </p>

      {/* Search Bar for any college */}
      <div className="a-card p-4 mb-8">
        <h2 className="section-heading mb-2">Search College NIRF Rank</h2>
        <div className="flex gap-3 flex-wrap">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Enter College Name"
            className="input-field w-full md:w-auto px-3 py-2 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none"
          />
          <button
            onClick={handleSearch}
            className="btn-ghost px-4 py-2 rounded hover:bg-gray-700 transition-colors"
          >
            Search
          </button>
        </div>
      </div>

      {/* Top 10 Colleges */}
      <div className="a-card p-4 mb-8">
        <h2 className="section-heading mb-4">Top 10 Colleges (NIRF 2024)</h2>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-gray-300 border-b border-gray-600">
              <th className="py-2 pr-4">Rank</th>
              <th className="py-2 pr-4">College Name</th>
              <th className="py-2 pr-4">Official Link</th>
            </tr>
          </thead>
          <tbody>
            {topColleges.map((c) => (
              <tr key={c.rank} className="border-b border-gray-700 hover:bg-gray-800 transition-colors">
                <td className="py-2 pr-4">{c.rank}</td>
                <td className="py-2 pr-4">{c.name}</td>
                <td className="py-2 pr-4">
                  <a href={c.link} target="_blank" rel="noreferrer" className="a-link">
                    Visit Official Site ↗
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs text-gray-400">
          For full NIRF 2024 rankings, visit the <a href="https://www.nirfindia.org/Rankings/2024/EngineeringRanking.html?utm_source=chatgpt.com" target="_blank" rel="noreferrer" className="a-link">official NIRF page</a>.
        </p>
      </div>

      {/* Search NIRF page */}
      <div className="a-card p-4">
        <h2 className="section-heading mb-2">Search Directly on NIRF Site</h2>
        <p className="text-gray-200 mb-3">Search for any college directly on the official NIRF 2024 Engineering page.</p>
        <div className="flex gap-3 flex-wrap">
          <input
            type="text"
            value={nirfSearch}
            onChange={(e) => setNirfSearch(e.target.value)}
            placeholder="Enter College Name"
            className="input-field w-full md:w-auto px-3 py-2 rounded bg-gray-800 text-white border border-gray-600 focus:outline-none"
          />
          <button
            onClick={handleNirfSearch}
            className="btn-ghost px-4 py-2 rounded hover:bg-gray-700 transition-colors"
          >
            Search NIRF ↗
          </button>
        </div>
        <p className="mt-2 text-xs text-gray-400">
          Or visit the full <a href="https://www.nirfindia.org/Rankings/2024/EngineeringRanking.html?utm_source=chatgpt.com" target="_blank" rel="noreferrer" className="a-link">NIRF 2024 Engineering Rankings</a>.
        </p>
      </div>
    </motion.div>
  );
}
