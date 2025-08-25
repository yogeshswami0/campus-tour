import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/PagesAnimated.css";

export default function Placement() {
  const resources = [
    {
      title: "NIT Raipur Placement Reports",
      desc: "Official placement reports for UG & PG students with year-wise highlights, highest packages, and recruiter lists.",
      link: "https://tpo.nitrr.ac.in/Reports/senate_report_2024.pdf",
    },
    {
      title: "IIT Bombay Placement Cell",
      desc: "Provides detailed placement statistics including highest, average, and median packages, recruiters, and batch info.",
      link: "https://www.iitb.ac.in/en/placements",
    },
    {
      title: "IIT Delhi T&P Cell",
      desc: "Official page for training and placements with company-wise and branch-wise placements.",
      link: "https://tnp.iitd.ac.in/",
    },
    {
      title: "BITS Pilani Placements",
      desc: "Comprehensive placement data for all branches and details about recruiters visiting the campus.",
      link: "https://www.bits-pilani.ac.in/placements/",
    },
    {
      title: "NIRF — National Institutional Ranking Framework",
      desc: "Provides rankings and placement insights for top Indian institutions.",
      link: "https://www.nirfindia.org/",
    },
  ];

  const [search, setSearch] = useState("");

  const handleSearch = () => {
    if (search.trim() !== "") {
      const query = encodeURIComponent(`${search} official placement cell`);
      window.open(`https://www.google.com/search?q=${query}`, "_blank");
    }
  };

  return (
    <motion.div
      className="page-animated container mx-auto px-6 py-10 text-white"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="title-gradient mb-2">📊 Placement Reports</h1>
      <p className="subtitle-dim">
        Explore verified placement statistics and official sources for top Indian institutes. Always check official T&P pages for institute-specific data.
      </p>

      {/* Placement Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {resources.map((r, idx) => (
          <div key={idx} className="a-card hover-tilt">
            <h3 className="text-lg font-semibold">{r.title}</h3>
            <p className="text-gray-200 mt-2">{r.desc}</p>
            <a className="a-link mt-3 inline-block" href={r.link} target="_blank" rel="noreferrer">
              Visit Official Page ↗
            </a>
          </div>
        ))}
      </div>

      {/* Placement Insights */}
      <div className="a-card mt-8 no-tilt">
        <h2 className="section-heading">Placement Insights</h2>
        <p className="text-gray-200 mt-2">
          Top Indian institutes like IITs, NITs, and BITS Pilani maintain strong placement records. CS/IT/ECE branches usually see the highest packages, while Mechanical, Civil, and other core branches continue to have robust opportunities.
        </p>
        <p className="text-gray-200 mt-2">
          Leading recruiters include Google, Microsoft, Amazon, Adobe, Infosys, TCS, Flipkart, and more. Official placement reports provide details such as total students placed, placement percentages, highest & median salaries, and recruiter visits.
        </p>
      </div>

      {/* College Search Bar */}
      <div className="a-card mt-8 no-tilt">
        <h2 className="section-heading mb-2">Search a College Placement Page</h2>
        <p className="text-gray-200 mb-3">
          Enter the name of any Indian college to quickly find its official placement cell page or report via Google search.
        </p>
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
    </motion.div>
  );
}
