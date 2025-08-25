import { motion } from "framer-motion";
import { Link } from "wouter";
import "../styles/AnimatedPages.css";

export default function PrivacyPolicy() {
  return (
    <motion.div
      className="animated-page p-10 max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h1
        className="text-4xl font-extrabold mb-8 text-white"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Privacy Policy
      </motion.h1>

      <div className="animated-card text-gray-200">
        <h2 className="text-xl font-semibold mb-3">1. Information We Collect</h2>
        <p className="mb-4">
          We may collect personal details such as your name, email address,
          and browsing activity when you use our website. Non-personal
          information such as device type and browser version may also be
          collected for analytics.
        </p>

        <h2 className="text-xl font-semibold mb-3">2. How We Use Your Information</h2>
        <p className="mb-4">
          The information we gather is used to enhance your browsing experience,
          provide better recommendations, and ensure smooth functionality of our services.
          We do not sell or rent your data to any third party.
        </p>

        <h2 className="text-xl font-semibold mb-3">3. Cookies and Tracking</h2>
        <p className="mb-4">
          Our site uses cookies to remember preferences and gather insights into user behavior.
          You can manage cookie settings through your browser at any time.
        </p>

        <h2 className="text-xl font-semibold mb-3">4. Data Protection</h2>
        <p className="mb-4">
          We use encryption, secure servers, and limited access to safeguard your personal data.
          Despite our efforts, please note that no online platform is 100% secure.
        </p>

        <h2 className="text-xl font-semibold mb-3">5. Your Rights</h2>
        <p className="mb-4">
          You have the right to request access, correction, or deletion of your personal data
          at any time. Contact us through the support page if you wish to exercise these rights.
        </p>

        <h2 className="text-xl font-semibold mb-3">6. Policy Updates</h2>
        <p className="mb-4">
          This Privacy Policy may be updated from time to time. Please revisit this page
          to stay informed about any changes.
        </p>
      </div>

      <motion.div
        className="mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <Link
          to="/"
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-purple-600 hover:to-pink-500 px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300"
        >
          ⬅ Back to Home
        </Link>
      </motion.div>
    </motion.div>
  );
}
