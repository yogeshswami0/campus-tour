import { motion } from "framer-motion";
import "../styles/PagesAnimated.css";

// Example images – replace with high-res URLs or local images in your project
const imageBase = "https://images.unsplash.com/photo-"; 

export default function Campus() {
  const facilities = [
    { 
      title: "Central Library", 
      desc: "200k+ books, journals, e-resources, study lounges.", 
      img: `${imageBase}1567016549192-1c5f9a8c4f26?auto=format&fit=crop&w=800&q=80` 
    },
    { 
      title: "Innovation Labs", 
      desc: "AI, Robotics, IoT, 3D printing, cloud credits & hackathons.", 
      img: `${imageBase}1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80` 
    },
    { 
      title: "Hostels", 
      desc: "Wi-Fi, laundry, recreation rooms, 24×7 security.", 
      img: `${imageBase}1531369459021-12628713b59e?auto=format&fit=crop&w=800&q=80` 
    },
    { 
      title: "Sports Complex", 
      desc: "Cricket, football, basketball, gym, athletics track.", 
      img: `${imageBase}1521412644187-c49fa049e84d?auto=format&fit=crop&w=800&q=80` 
    },
    { 
      title: "Health Centre", 
      desc: "OPD, ambulance, tie-ups with city hospitals.", 
      img: `${imageBase}1508766206392-8bd5cf550d1d?auto=format&fit=crop&w=800&q=80` 
    },
    { 
      title: "Cafeteria", 
      desc: "Multi-cuisine hygienic food courts & evening kiosks.", 
      img: `${imageBase}1496345875653-94d6cf9fb49c?auto=format&fit=crop&w=800&q=80` 
    },
  ];

  const virtualTours = [
    { name: "IIT Bombay Virtual Tour", url: "https://www.iitb.ac.in/en/virtual-tour" },
    { name: "IIT Delhi Campus (T&P site)", url: "https://tnp.iitd.ac.in/" },
    { name: "BITS Pilani Campus", url: "https://www.bits-pilani.ac.in/" },
  ];

  return (
    <motion.div
      className="page-animated container mx-auto px-6 py-10 text-white"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="title-gradient mb-2">🏫 Campus Life & Facilities</h1>
      <p className="subtitle-dim mb-6">
        Explore the vibrant campus life, modern infrastructure, and academic excellence of top Indian institutes. 
        This page gives a visual tour along with essential details about facilities and amenities.
      </p>

      {/* Facilities with images */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {facilities.map((f, idx) => (
          <div key={idx} className="a-card hover-tilt overflow-hidden">
            <img 
              src={f.img} 
              alt={f.title} 
              className="w-full h-48 object-cover rounded-t-md"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="text-gray-200 mt-2">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Campus overview */}
      <div className="a-card mt-12 p-6 bg-gray-900 text-gray-200">
        <h2 className="text-xl font-semibold mb-2">Campus Overview</h2>
        <p className="mb-2">
          Modern Indian institutes boast world-class infrastructure including research labs, innovation centers, and 
          green campuses that promote holistic development. Students have access to libraries, co-working spaces, sports complexes, 
          cafeterias, and healthcare facilities—all designed to nurture creativity, collaboration, and wellbeing.
        </p>
        <p>
          Many campuses also provide virtual tours and interactive guides to help students explore facilities before visiting in person.
        </p>
      </div>

      {/* Virtual tours */}
      <h2 className="section-heading mt-12">Virtual Tours / Official Pages</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        {virtualTours.map((v, i) => (
          <div key={i} className="a-card hover-tilt">
            <a className="a-link" href={v.url} target="_blank" rel="noreferrer">
              {v.name} ↗
            </a>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
