import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/PagesAnimated.css";

type Review = {
  name: string;
  branch: string;
  rating: number;
  review: string;
  avatar?: string; // optional profile image
};

export default function StudentReview() {
  const [filter, setFilter] = useState("");
  
  const reviews: Review[] = [
    { name: "Amit Sharma", branch: "CSE", rating: 5, review: "Excellent coding culture, strong peer group, frequent contests and mentorship.", avatar: "https://i.pravatar.cc/100?img=1" },
    { name: "Priya Verma", branch: "ECE", rating: 4, review: "Great labs, helpful profs, multiple technical societies. Hostels are good.", avatar: "https://i.pravatar.cc/100?img=2" },
    { name: "Rahul Mehta", branch: "Mechanical", rating: 3, review: "Core opportunities exist; facilities improving. Sports culture is strong.", avatar: "https://i.pravatar.cc/100?img=3" },
    { name: "Sneha Kapoor", branch: "CSE", rating: 4, review: "Collaborative environment and great hackathons.", avatar: "https://i.pravatar.cc/100?img=4" },
    { name: "Ankit Jain", branch: "ECE", rating: 5, review: "Professors are supportive, labs are state-of-the-art.", avatar: "https://i.pravatar.cc/100?img=5" },
  ];

  const filteredReviews = reviews.filter(r => r.branch.toLowerCase().includes(filter.toLowerCase()));

  return (
    <motion.div
      className="page-animated container mx-auto px-6 py-10 text-white"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="title-gradient mb-2">📝 Student Reviews</h1>
      <p className="subtitle-dim mb-4">
        Real experiences shared by students about academics, placements, facilities, and culture.
      </p>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by branch (e.g., CSE, ECE)"
          className="w-full md:w-1/3 px-4 py-2 rounded bg-gray-800 text-white focus:outline-none"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      <div className="space-y-6">
        {filteredReviews.map((r, idx) => (
          <div key={idx} className="a-card hover-tilt flex items-start gap-4">
            {r.avatar && <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full object-cover mt-1" />}
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{r.name} <span className="text-gray-300">({r.branch})</span></h3>
                <p className="text-yellow-400 text-lg">{Array.from({ length: r.rating }).map((_, i) => "⭐")}</p>
              </div>
              <p className="text-gray-200 mt-2">{r.review}</p>
            </div>
          </div>
        ))}
        {filteredReviews.length === 0 && <p className="text-gray-400">No reviews found for this branch.</p>}
      </div>

      <div className="a-card mt-10 no-tilt">
        <h3 className="text-lg font-semibold mb-2">Contribute Your Review</h3>
        <p className="text-gray-200">
          Want to help others choose better? Share your honest feedback.
        </p>
        <div className="mt-3 flex gap-3 flex-wrap">
          <a className="btn-ghost" href="mailto:swamiyogesh670@gmail.com?subject=Student%20Review%20Submission" rel="noreferrer">
            Email Us
          </a>
          <a className="btn-ghost" href="https://docs.google.com/forms" target="_blank" rel="noreferrer">
            Submit via Google Form
          </a>
        </div>
      </div>
    </motion.div>
  );
}
