import { motion } from "framer-motion";
import { Link } from "wouter";
import "../styles/datalink.css";

export default function DataSources() {
  const sources = [
    {
      name: "JoSAA (Joint Seat Allocation Authority)",
      url: "https://josaa.nic.in/",
      desc: "Official portal for IITs, NITs, IIITs, and GFTIs counseling & seat allocation.",
    },
    {
      name: "NIRF (National Institutional Ranking Framework)",
      url: "https://www.nirfindia.org/",
      desc: "Government rankings of Indian universities and colleges.",
    },
    {
      name: "AICTE (All India Council for Technical Education)",
      url: "https://www.aicte-india.org/",
      desc: "Regulatory body providing approvals to technical institutions in India.",
    },
    {
      name: "UGC (University Grants Commission)",
      url: "https://www.ugc.ac.in/",
      desc: "Official site for higher education regulations and recognized universities.",
    },
    {
      name: "India Education Ministry",
      url: "https://www.education.gov.in/",
      desc: "Government of India portal for education-related policies and institutions.",
    },
    {
      name: "NAAC (National Assessment and Accreditation Council)",
      url: "https://www.naac.gov.in/",
      desc: "Quality assurance body for higher education institutions in India.",
    },
    {
      name: "NPTEL (National Programme on Technology Enhanced Learning)",
      url: "https://nptel.ac.in/",
      desc: "Free online courses from IITs and IISc under MHRD.",
    },
    {
      name: "CollegeDunia",
      url: "https://collegedunia.com/",
      desc: "Popular platform for college reviews, courses, and admission updates.",
    },
    {
      name: "Shiksha",
      url: "https://www.shiksha.com/",
      desc: "Educational portal providing college comparisons, courses, and career guidance.",
    },
  ];

  return (
    <motion.div
      className="p-10 max-w-6xl mx-auto"
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-bold mb-6 text-center text-gradient">
        📚 Data Sources
      </h1>
      <p className="subtitle mb-6 text-center">
  Our data is collected from trusted and verified official sources to ensure
  accuracy and reliability. Explore the following resources:
</p>


      {/* Two column layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Data Sources */}
        <div className="grid gap-6">
          {sources.map((src, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="source-card"
            >
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-blue-300 hover:underline"
              >
                {src.name}
              </a>
              <p className="text-gray-200 text-sm mt-2">{src.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Developer Info Column */}
        <motion.div
          className="source-card p-6"
          whileHover={{ scale: 1.03 }}
        >
        <h2 className="text-2xl font-bold mb-4">👨‍💻 Developer Info</h2>
        <p><strong>Name:</strong> <span>Yogesh Swami</span></p>
        <p><strong>Email:</strong> <span>swamiyogesh670@gmail.com</span></p>
        <p><strong>Phone:</strong> <span>+91-7878753174</span></p>

          <p>
            <strong>Instagram:</strong>{" "}
            <a href="https://www.instagram.com/yogeshswami0" target="_blank" rel="noreferrer">
              @yogeshswami0
            </a>
          </p>
          <p>
            <strong>GitHub:</strong>{" "}
            <a href="https://github.com/yourgithub" target="_blank" rel="noreferrer">
              github.com/yourgithub
            </a>
          </p>
          <p>
            <strong>LinkedIn:</strong>{" "}
            <a href="https://www.linkedin.com/in/yogesh-swami-a3095b288" target="_blank" rel="noreferrer">
              linkedin.com/in/yogesh-swami
            </a>
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4">
            <a
              href="https://x.com/yogeshs68542619"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon twitter"
            >
              <i className="fab fa-twitter"></i>
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon facebook"
            >
              <i className="fab fa-facebook"></i>
            </a>
            <a
              href="https://www.instagram.com/yogeshswami0"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/yogesh-swami-a3095b288"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon linkedin"
            >
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </motion.div>
      </div>

      <div className="text-center mt-8">
        <Link
          to="/"
          className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg shadow-lg transition-all"
        >
          ⬅ Back to Home
        </Link>
      </div>
    </motion.div>
  );
}
