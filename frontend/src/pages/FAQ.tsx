import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/PagesAnimated.css";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  const faqs = [
    {
      q: "Where can I find official opening & closing ranks?",
      a: "Use JoSAA for IIT/NIT/IIIT/GFTI and CSAB for special rounds. For state exams, refer to their official portals.",
      links: [
        { label: "JoSAA", url: "https://josaa.nic.in/" },
        { label: "CSAB", url: "https://csab.nic.in/" },
        { label: "WBJEE", url: "https://wbjeeb.nic.in/" },
        { label: "MHT-CET", url: "https://cetcell.mahacet.org/" },
      ],
    },
    {
      q: "How do I verify a college’s approval/accreditation?",
      a: "Use AICTE for approvals, UGC for recognition, and NAAC/NBA for accreditation details.",
      links: [
        { label: "AICTE", url: "https://www.aicte-india.org/approvals" },
        { label: "UGC", url: "https://www.ugc.ac.in/" },
        { label: "NAAC", url: "https://www.naac.gov.in/" },
        { label: "NBA", url: "https://www.nbaind.org/" },
      ],
    },
    {
      q: "Where can I get official statistics about higher education?",
      a: "AISHE publishes national statistics annually. NIRF publishes rankings and category-wise metrics.",
      links: [
        { label: "AISHE", url: "https://aishe.gov.in/aishe/home" },
        { label: "NIRF", url: "https://www.nirfindia.org/" },
      ],
    },
    {
      q: "How do I keep my certificates safely?",
      a: "Use DigiLocker for secure, government-verified digital documents.",
      links: [{ label: "DigiLocker", url: "https://www.digilocker.gov.in/" }],
    },
    {
      q: "How can I check placement statistics for a college?",
      a: "Refer to the official Training & Placement (T&P) cell page of the institute or government reports like NIRF.",
      links: [
        { label: "IIT Bombay Placements", url: "https://www.iitb.ac.in/en/placements" },
        { label: "IIT Delhi T&P", url: "https://tnp.iitd.ac.in/" },
        { label: "BITS Pilani Placements", url: "https://www.bits-pilani.ac.in/placements/" },
      ],
    },
    {
      q: "Where can I find official syllabus and course structure?",
      a: "College websites usually host the most updated syllabus. For central universities, check UGC / AICTE portals.",
      links: [
        { label: "AICTE Curriculum", url: "https://www.aicte-india.org/" },
        { label: "UGC Guidelines", url: "https://www.ugc.ac.in/" },
      ],
    },
    {
      q: "How do I find hostel and campus facilities?",
      a: "Most colleges provide a virtual tour or campus life section on their official website.",
      links: [
        { label: "IIT Bombay Virtual Tour", url: "https://www.iitb.ac.in/en/virtual-tour" },
        { label: "IIT Delhi Campus", url: "https://tnp.iitd.ac.in/" },
      ],
    },
    {
      q: "How to contribute a review or feedback?",
      a: "You can share your experience via email or official Google Form submissions to help others make informed decisions.",
      links: [
        { label: "Submit via Email", url: "mailto:swamiyogesh670@gmail.com?subject=Student%20Review%20Submission" },
        { label: "Submit via Google Form", url: "https://docs.google.com/forms" },
      ],
    },
  ];

  return (
    <motion.div
      className="page-animated container mx-auto px-6 py-10 text-white"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="title-gradient mb-2">❓ Frequently Asked Questions</h1>
      <p className="subtitle-dim">Quick answers with official links wherever possible.</p>

      <div className="mt-8 space-y-4">
        {faqs.map((f, idx) => {
          const isOpen = open === idx;
          return (
            <div
              key={idx}
              className={`faq-item a-card ${isOpen ? "open" : ""}`}
              onClick={() => setOpen(isOpen ? null : idx)}
            >
              <div className="faq-q">
                <h3 className="text-lg font-semibold">{f.q}</h3>
                <span className="faq-icon">{isOpen ? "−" : "+"}</span>
              </div>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="faq-a"
                  >
                    <p className="text-gray-200">{f.a}</p>
                    {f.links?.length && (
                      <ul className="list-links mt-3">
                        {f.links.map((l, i) => (
                          <li key={i}>
                            <a className="a-link" href={l.url} target="_blank" rel="noreferrer">
                              {l.label} ↗
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
