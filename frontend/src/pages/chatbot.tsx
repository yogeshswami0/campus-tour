import React, { useState } from "react";
import { motion } from "framer-motion";
import "../styles/chatbot.css";

const ChatInfo: React.FC = () => {
  const [showChatbot, setShowChatbot] = useState(false);

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6, staggerChildren: 0.2 } },
  };

  return (
    <motion.div 
      className="page-container px-6 py-10"
      initial="hidden"
      animate="visible"
      variants={sectionVariants}
    >
      {/* Page Title */}
      <motion.h1 variants={cardVariants} className="page-title text-center mb-6">
        🎓 JOSAA & College Admission Info
      </motion.h1>

      <motion.p variants={cardVariants} className="page-subtitle text-center mb-10">
        Get detailed guidance on JOSAA counselling, admission process, required documents, and more.  
        Use the chatbot for quick answers or personalized guidance. 🤖
      </motion.p>

      {/* Info Cards */}
      <motion.div variants={cardVariants} className="cards-grid mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          variants={cardVariants} 
          className="info-card hover:shadow-xl transition-shadow p-6 rounded-xl bg-white"
        >
          <div className="icon mb-3 text-2xl">📝</div>
          <h2 className="card-title mb-2 font-semibold text-xl">JOSAA Counselling</h2>
          <p className="card-text text-gray-700">
            JOSAA (Joint Seat Allocation Authority) manages seat allocation for IITs, NITs, IIITs, and GFTIs.  
            Follow the official site for registration, choice filling, and seat allotment:  
            <a 
              href="https://josaa.nic.in/" 
              target="_blank" 
              rel="noreferrer" 
              className="text-blue-600 underline ml-1"
            >
              https://josaa.nic.in/
            </a>
          </p>
        </motion.div>

        <motion.div 
          variants={cardVariants} 
          className="info-card hover:shadow-xl transition-shadow p-6 rounded-xl bg-white"
        >
          <div className="icon mb-3 text-2xl">📄</div>
          <h2 className="card-title mb-2 font-semibold text-xl">Required Documents</h2>
          <ul className="card-list text-gray-700 list-disc list-inside">
            <li>✅ JEE Main / Advanced Score Card</li>
            <li>✅ Class 12th Marksheet & Certificate</li>
            <li>✅ Photo ID (Aadhaar / Passport / Driving License)</li>
            <li>✅ Passport Size Photographs</li>
            <li>✅ Category / PwD Certificate (if applicable)</li>
          </ul>
        </motion.div>
      </motion.div>

      {/* Chatbot Toggle */}
      <motion.div variants={cardVariants} className="chatbot-toggle mb-10 text-center">
        <button 
          onClick={() => setShowChatbot(!showChatbot)} 
          className="btn-primary px-6 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors"
        >
          {showChatbot ? "Hide Chatbot 🤖" : "Open Chatbot 🤖"}
        </button>
      </motion.div>

      {/* Chatbot Iframe */}
      {showChatbot && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }} 
          animate={{ opacity: 1, height: 500 }} 
          transition={{ duration: 0.5 }}
          className="chatbot-frame mb-10 border rounded-xl overflow-hidden"
        >
          <iframe
            src="https://cdn.botpress.cloud/webchat/v3.2/shareable.html?configUrl=https://files.bpcontent.cloud/2025/08/16/06/20250816060425-A66CHJGU.json"
            title="Chatbot"
            allow="microphone; camera"
            style={{ width: "100%", height: "100%", border: "none" }}
          />
        </motion.div>
      )}

      {/* NIRF Rankings Section */}
      <motion.div 
        variants={cardVariants} 
        className="nirf-section hover:shadow-xl transition-shadow p-6 rounded-xl mb-10 bg-white"
      >
        <div className="nirf-header mb-3 font-semibold text-xl">🏆 NIRF Rankings</div>
        <p className="nirf-text mb-3 text-gray-700">
          Explore the latest NIRF Engineering Rankings and find your preferred colleges.  
          Click below for the official 2024 rankings:
        </p>
        <a 
          href="https://www.nirfindia.org/Rankings/2024/EngineeringRanking.html?utm_source=chatgpt.com" 
          target="_blank" 
          rel="noreferrer" 
          className="btn-primary px-4 py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors inline-block"
        >
          View NIRF 2024 Rankings
        </a>
      </motion.div>

      {/* Extra Tips */}
      <motion.div variants={cardVariants} className="extra-info p-6 rounded-xl bg-gray-50 text-gray-700 shadow-md">
        <h2 className="mb-3 font-semibold text-xl">💡 Tips & Guidance</h2>
        <ul className="list-disc list-inside">
          <li>Regularly check the JOSAA website for counselling updates.</li>
          <li>Keep scanned copies of all required documents ready.</li>
          <li>Use the chatbot for instant answers about seat allocation and admission queries.</li>
          <li>Refer to NIRF rankings before making college choices.</li>
        </ul>
      </motion.div>
    </motion.div>
  );
};

export default ChatInfo;
