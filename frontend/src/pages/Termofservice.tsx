import { motion } from "framer-motion";
import { Link } from "wouter";
import "../styles/AnimatedPages.css";

export default function TermsOfService() {
  return (
    <motion.div
      className="animated-page p-10 max-w-4xl mx-auto"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h1
        className="text-4xl font-extrabold mb-8 text-white"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        Terms of Service
      </motion.h1>

      <div className="animated-card text-gray-200">
        <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
        <p className="mb-4">
          By accessing or using our platform, you confirm that you agree to these terms
          and conditions. If you do not agree, please discontinue using our services.
        </p>

        <h2 className="text-xl font-semibold mb-3">2. User Responsibilities</h2>
        <p className="mb-4">
          You are responsible for maintaining the confidentiality of your account and for
          all activities under it. You agree not to misuse the platform, including but not
          limited to hacking, spamming, or spreading harmful content.
        </p>

        <h2 className="text-xl font-semibold mb-3">3. Service Availability</h2>
        <p className="mb-4">
          While we strive to provide uninterrupted access, we do not guarantee that the
          platform will always be available. Maintenance, upgrades, or unexpected issues
          may cause downtime.
        </p>

        <h2 className="text-xl font-semibold mb-3">4. Content Ownership</h2>
        <p className="mb-4">
          All content, trademarks, and data provided on this platform remain the
          intellectual property of their respective owners. Unauthorized use is strictly
          prohibited.
        </p>

        <h2 className="text-xl font-semibold mb-3">5. Termination</h2>
        <p className="mb-4">
          We reserve the right to suspend or terminate your access at any time if we find
          violations of these terms or harmful behavior towards the platform or users.
        </p>

        <h2 className="text-xl font-semibold mb-3">6. Updates to Terms</h2>
        <p className="mb-4">
          These Terms of Service may be revised periodically. Continued use of our platform
          after changes means you accept the updated terms.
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
          className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-blue-600 hover:to-purple-500 px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300"
        >
          ⬅ Back to Home
        </Link>
      </motion.div>
    </motion.div>
  );
}
