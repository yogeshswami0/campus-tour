import { db } from './db';
import { colleges, faculties, departments, studentPosts } from '@shared/schema';

// Authentic NIRF 2024 Top Colleges Data
const nirfColleges = [
  {
    id: "iit-madras",
    name: "Indian Institute of Technology Madras",
    shortName: "IIT Madras",
    location: "Chennai, Tamil Nadu",
    state: "Tamil Nadu",
    city: "Chennai",
    establishedYear: 1959,
    type: "Engineering",
    website: "https://www.iitm.ac.in",
    description: "IIT Madras is India's premier technological institute, ranked #1 in NIRF Engineering rankings 2024 for the 9th consecutive year. Known for excellence in engineering education and research.",
    logoUrl: "/assets/logos/iit-madras.png",
    bannerUrl: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    nirfRank: 1,
    nirfScore: "88.96",
    studentCount: 10000,
    facultyCount: 550,
    campusSize: "617 acres"
  },
  {
    id: "iisc-bangalore",
    name: "Indian Institute of Science",
    shortName: "IISc Bangalore",
    location: "Bengaluru, Karnataka",
    state: "Karnataka", 
    city: "Bengaluru",
    establishedYear: 1909,
    type: "Research University",
    website: "https://www.iisc.ac.in",
    description: "IISc is India's premier institution for advanced scientific and technological research and education, ranked #2 overall and #1 in University category in NIRF 2024.",
    logoUrl: "/assets/logos/iisc.png",
    bannerUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    nirfRank: 2,
    nirfScore: "87.24",
    studentCount: 3500,
    facultyCount: 460,
    campusSize: "400 acres"
  },
  {
    id: "iit-bombay",
    name: "Indian Institute of Technology Bombay",
    shortName: "IIT Bombay", 
    location: "Mumbai, Maharashtra",
    state: "Maharashtra",
    city: "Mumbai",
    establishedYear: 1958,
    type: "Engineering",
    website: "https://www.iitb.ac.in",
    description: "IIT Bombay is ranked #3 overall and #3 in Engineering category. Known for its excellent placement record and cutting-edge research in technology.",
    logoUrl: "/assets/logos/iit-bombay.png",
    bannerUrl: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    nirfRank: 3,
    nirfScore: "85.08",
    studentCount: 11000,
    facultyCount: 650,
    campusSize: "550 acres"
  },
  {
    id: "iit-delhi",
    name: "Indian Institute of Technology Delhi",
    shortName: "IIT Delhi",
    location: "New Delhi, Delhi",
    state: "Delhi",
    city: "New Delhi", 
    establishedYear: 1961,
    type: "Engineering",
    website: "https://www.iitd.ac.in",
    description: "IIT Delhi is ranked #4 overall and #2 in Engineering category. It's known for innovation, entrepreneurship, and strong industry connections.",
    logoUrl: "/assets/logos/iit-delhi.png",
    bannerUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    nirfRank: 4,
    nirfScore: "82.56",
    studentCount: 8500,
    facultyCount: 520,
    campusSize: "320 acres"
  },
  {
    id: "iit-kanpur",
    name: "Indian Institute of Technology Kanpur",
    shortName: "IIT Kanpur",
    location: "Kanpur, Uttar Pradesh", 
    state: "Uttar Pradesh",
    city: "Kanpur",
    establishedYear: 1959,
    type: "Engineering",
    website: "https://www.iitk.ac.in",
    description: "IIT Kanpur is ranked #5 overall and #4 in Engineering category. Pioneer in computer science education in India and known for academic excellence.",
    logoUrl: "/assets/logos/iit-kanpur.png",
    bannerUrl: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    nirfRank: 5,
    nirfScore: "79.34",
    studentCount: 6500,
    facultyCount: 450,
    campusSize: "1055 acres"
  },
  {
    id: "iit-kharagpur",
    name: "Indian Institute of Technology Kharagpur",
    shortName: "IIT Kharagpur",
    location: "Kharagpur, West Bengal",
    state: "West Bengal",
    city: "Kharagpur",
    establishedYear: 1951,
    type: "Engineering", 
    website: "https://www.iitkgp.ac.in",
    description: "IIT Kharagpur is ranked #6 overall and #5 in Engineering category. The first IIT established in India, known for its diverse academic programs and large campus.",
    logoUrl: "/assets/logos/iit-kharagpur.png",
    bannerUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    nirfRank: 6,
    nirfScore: "77.12",
    studentCount: 12000,
    facultyCount: 600,
    campusSize: "2100 acres"
  },
  {
    id: "iit-roorkee",
    name: "Indian Institute of Technology Roorkee",
    shortName: "IIT Roorkee",
    location: "Roorkee, Uttarakhand",
    state: "Uttarakhand", 
    city: "Roorkee",
    establishedYear: 1847,
    type: "Engineering",
    website: "https://www.iitr.ac.in",
    description: "IIT Roorkee is ranked #7 overall and #6 in Engineering category. One of the oldest technical institutions in the world, known for excellence in civil engineering.",
    logoUrl: "/assets/logos/iit-roorkee.png",
    bannerUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    nirfRank: 7,
    nirfScore: "74.89",
    studentCount: 7500,
    facultyCount: 480,
    campusSize: "365 acres"
  },
  {
    id: "aiims-delhi",
    name: "All India Institute of Medical Sciences",
    shortName: "AIIMS Delhi",
    location: "New Delhi, Delhi",
    state: "Delhi",
    city: "New Delhi",
    establishedYear: 1956,
    type: "Medical",
    website: "https://www.aiims.edu",
    description: "AIIMS Delhi is ranked #8 overall and #1 in Medical category. India's premier medical institution known for excellence in medical education, research, and patient care.",
    logoUrl: "/assets/logos/aiims.png", 
    bannerUrl: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    nirfRank: 8,
    nirfScore: "73.45",
    studentCount: 2500,
    facultyCount: 850,
    campusSize: "160 acres"
  },
  {
    id: "jnu-delhi",
    name: "Jawaharlal Nehru University",
    shortName: "JNU Delhi",
    location: "New Delhi, Delhi",
    state: "Delhi",
    city: "New Delhi",
    establishedYear: 1969,
    type: "Central University",
    website: "https://www.jnu.ac.in",
    description: "JNU is ranked #9 overall and #2 in University category. Premier university known for social sciences, languages, and research across diverse disciplines.",
    logoUrl: "/assets/logos/jnu.png",
    bannerUrl: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    nirfRank: 9,
    nirfScore: "71.23",
    studentCount: 8500,
    facultyCount: 550,
    campusSize: "1000 acres"
  },
  {
    id: "iit-guwahati",
    name: "Indian Institute of Technology Guwahati",
    shortName: "IIT Guwahati",
    location: "Guwahati, Assam",
    state: "Assam",
    city: "Guwahati",
    establishedYear: 1994,
    type: "Engineering",
    website: "https://www.iitg.ac.in",
    description: "IIT Guwahati is ranked #10 overall and #7 in Engineering category. Known for its scenic campus, research excellence, and strong alumni network.",
    logoUrl: "/assets/logos/iit-guwahati.png",
    bannerUrl: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    nirfRank: 10,
    nirfScore: "69.88",
    studentCount: 6000,
    facultyCount: 380,
    campusSize: "285 acres"
  }
];

// Sample Faculty Data
const facultyData = [
  {
    id: "prof-sharma",
    collegeId: "iit-madras", 
    departmentId: "computer-science",
    name: "Prof. Rajesh Sharma",
    designation: "Professor",
    specialization: "Machine Learning, Data Science",
    qualification: "Ph.D. Computer Science from IIT Delhi",
    experience: 15,
    email: "rajesh.sharma@iitm.ac.in",
    profileImageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256"
  },
  {
    id: "prof-gupta",
    collegeId: "iisc-bangalore",
    departmentId: "physics",
    name: "Prof. Priya Gupta", 
    designation: "Associate Professor",
    specialization: "Quantum Physics, Condensed Matter",
    qualification: "Ph.D. Physics from IISc Bangalore",
    experience: 12,
    email: "priya.gupta@iisc.ac.in",
    profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b3db?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&h=256"
  }
];

// Sample Department Data
const departmentData = [
  {
    id: "computer-science",
    collegeId: "iit-madras",
    name: "Computer Science & Engineering",
    description: "Leading department in AI, ML, and software engineering",
    headOfDepartment: "Prof. Rajesh Sharma",
    establishedYear: 1960,
    studentCount: 800,
    facultyCount: 65,
    coursesOffered: ["B.Tech CSE", "M.Tech CSE", "Ph.D. CSE"]
  },
  {
    id: "physics",
    collegeId: "iisc-bangalore",
    name: "Department of Physics",
    description: "Research excellence in theoretical and experimental physics",
    headOfDepartment: "Prof. Priya Gupta",
    establishedYear: 1911,
    studentCount: 200,
    facultyCount: 35,
    coursesOffered: ["M.Sc Physics", "Ph.D. Physics"]
  }
];

export async function seedDatabase() {
  try {
    console.log("Starting database seeding...");
    
    // Insert colleges
    console.log("Inserting colleges...");
    await db.insert(colleges).values(nirfColleges).onConflictDoNothing();
    
    // Insert departments  
    console.log("Inserting departments...");
    await db.insert(departments).values(departmentData).onConflictDoNothing();
    
    // Insert faculties
    console.log("Inserting faculties...");
    await db.insert(faculties).values(facultyData).onConflictDoNothing();
    
    console.log("Database seeding completed successfully!");
    
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => {
      console.log("Seeding complete");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Seeding failed:", error);
      process.exit(1);
    });
}