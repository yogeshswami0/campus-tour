// import mongoose from 'mongoose';
// import { College, Faculty, Department, Company, CollegeRecruiter, Event, StudentPost, User, Group, GroupMessage, PlacementStats } from './models/index.js';

// // Top Indian colleges data
// const collegesData = [
//   {
//     name: 'Indian Institute of Technology Delhi',
//     shortName: 'IIT Delhi',
//     location: 'Hauz Khas, New Delhi, Delhi 110016',
//     state: 'Delhi',
//     city: 'New Delhi',
//     establishedYear: 1961,
//     type: 'Public',
//     logoUrl: 'https://upload.wikimedia.org/wikipedia/en/f/fd/Indian_Institute_of_Technology_Delhi_Logo.svg',
//     bannerUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600',
//     studentCount: 8279,
//     nirfRank: 2,
//     nirfScore: '88.96',
//     description: 'IIT Delhi is one of the premier engineering institutions in India, known for excellence in technical education and research.',
//     website: 'https://home.iitd.ac.in/',
//     contactEmail: 'info@iitd.ac.in'
//   },
//   //nit jamshedpur
//   {
//     name: 'National Institute of Technology Jamshedpur',
//     shortName: 'NIT Jamshedpur',
//     location: 'Jamshedpur, Jharkhand 831014',
//     state: 'Jharkhand',
//     city: 'Jamshedpur',
//     establishedYear: 1960,
//     type: 'Public',
//     logoUrl: 'https://upload.wikimedia.org/wikipedia/en/4/4f/NIT_Jamshedpur_Logo.png',
//     bannerUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600',
//     studentCount: 6000,
//     nirfRank: 10,
//     nirfScore: '70.12',
//     description: 'NIT Jamshedpur is one of the leading National Institutes of Technology in India.',
//     website: 'https://www.nitjsr.ac.in/',
//     contactEmail: 'info@nitjsr.ac.in'
//   },
//   {
//     name: 'Indian Institute of Technology Kharagpur',
//     shortName: 'IIT KGP',
//     location: 'Kharagpur, West Bengal 721302',
//     state: 'West Bengal',
//     city: 'Kharagpur',
//     establishedYear: 1951,
//     type: 'Public',
//     logoUrl: 'https://upload.wikimedia.org/wikipedia/en/4/4f/Indian_Institute_of_Technology_Kharagpur_Logo.svg',
//     bannerUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600',
//     studentCount: 8000,
//     nirfRank: 5,
//     nirfScore: '85.12',
//     description: 'IIT Kharagpur is the first IIT established in India, known for its diverse academic programs and research.',
//     website: 'https://www.iitkgp.ac.in/',
//     contactEmail: 'info@iitkgp.ac.in'
//   },
//   {
//     name: 'Indian Institute of Technology Bombay',
//     shortName: 'IIT Bombay',
//     location: 'Powai, Mumbai, Maharashtra 400076',
//     state: 'Maharashtra',
//     city: 'Mumbai',
//     establishedYear: 1958,
//     type: 'Public',
//     logoUrl: 'https://upload.wikimedia.org/wikipedia/en/1/1d/Indian_Institute_of_Technology_Bombay_Logo.svg',
//     bannerUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600',
//     studentCount: 10171,
//     nirfRank: 1,
//     nirfScore: '90.04',
//     description: 'IIT Bombay is the top-ranked engineering institution in India, renowned for cutting-edge research and innovation.',
//     website: 'https://www.iitb.ac.in/',
//     contactEmail: 'info@iitb.ac.in'
//   },
//   {
//     name: 'Indian Institute of Science',
//     shortName: 'IISc Bangalore',
//     location: 'CV Raman Avenue, Bangalore, Karnataka 560012',
//     state: 'Karnataka',
//     city: 'Bangalore',
//     establishedYear: 1909,
//     type: 'Public',
//     logoUrl: 'https://upload.wikimedia.org/wikipedia/en/9/91/Indian_Institute_of_Science_Logo.svg',
//     bannerUrl: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600',
//     studentCount: 3500,
//     nirfRank: 1,
//     nirfScore: '91.26',
//     description: 'IISc is India\'s premier institution for advanced scientific and technological research and education.',
//     website: 'https://iisc.ac.in/',
//     contactEmail: 'info@iisc.ac.in'
//   },
//   {
//     name: 'National Institute of Technology Tiruchirappalli',
//     shortName: 'NIT Trichy',
//     location: 'Tiruchirappalli, Tamil Nadu 620015',
//     state: 'Tamil Nadu',
//     city: 'Tiruchirappalli',
//     establishedYear: 1964,
//     type: 'Public',
//     logoUrl: 'https://upload.wikimedia.org/wikipedia/en/e/ec/NIT_Trichy_Logo.png',
//     bannerUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600',
//     studentCount: 7500,
//     nirfRank: 8,
//     nirfScore: '72.14',
//     description: 'NIT Trichy is one of the leading National Institutes of Technology in India.',
//     website: 'https://www.nitt.edu/',
//     contactEmail: 'info@nitt.edu'
//   },
//   {
//     name: 'University of Delhi',
//     shortName: 'DU',
//     location: 'Delhi University, Delhi 110007',
//     state: 'Delhi',
//     city: 'New Delhi',
//     establishedYear: 1922,
//     type: 'Public',
//     logoUrl: 'https://upload.wikimedia.org/wikipedia/en/0/0c/University_of_Delhi.svg',
//     bannerUrl: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600',
//     studentCount: 132000,
//     nirfRank: 11,
//     nirfScore: '68.77',
//     description: 'University of Delhi is one of the largest universities in India.',
//     website: 'https://www.du.ac.in/',
//     contactEmail: 'info@du.ac.in'
//   }
// ];

// const companiesData = [
//   { name: 'Google', industry: 'Technology', website: 'https://google.com', logoUrl: 'https://logo.clearbit.com/google.com' },
//   { name: 'Microsoft', industry: 'Technology', website: 'https://microsoft.com', logoUrl: 'https://logo.clearbit.com/microsoft.com' },
//   { name: 'Amazon', industry: 'E-commerce', website: 'https://amazon.com', logoUrl: 'https://logo.clearbit.com/amazon.com' },
//   { name: 'Apple', industry: 'Technology', website: 'https://apple.com', logoUrl: 'https://logo.clearbit.com/apple.com' },
//   { name: 'Infosys', industry: 'IT Services', website: 'https://infosys.com', logoUrl: 'https://logo.clearbit.com/infosys.com' },
//   { name: 'TCS', industry: 'IT Services', website: 'https://tcs.com', logoUrl: 'https://logo.clearbit.com/tcs.com' }
// ];

// export async function seedDatabase() {
//   try {
//     console.log('🌱 Starting database seeding...');

//     // Clear existing data
//     await Promise.all([
//       College.deleteMany({}),
//       Faculty.deleteMany({}),
//       Department.deleteMany({}),
//       Company.deleteMany({}),
//       CollegeRecruiter.deleteMany({}),
//       Event.deleteMany({}),
//       StudentPost.deleteMany({}),
//       User.deleteMany({}),
//       Group.deleteMany({}),
//       GroupMessage.deleteMany({}),
//       PlacementStats.deleteMany({})
//     ]);

//     // Insert colleges
//     const colleges = await College.insertMany(collegesData);
//     console.log(`✅ Inserted ${colleges.length} colleges`);

//     // Insert companies
//     const companies = await Company.insertMany(companiesData);
//     console.log(`✅ Inserted ${companies.length} companies`);

//     // Create departments and faculty
//     const departmentsData = [];
//     const facultyData = [];
//     const eventsData = [];

//     for (const college of colleges) {
//       // Departments
//       const depts = [
//         { name: 'Computer Science', headOfDepartment: 'Dr. Rajesh Kumar', studentCount: 800 },
//         { name: 'Electrical Engineering', headOfDepartment: 'Dr. Priya Sharma', studentCount: 600 },
//         { name: 'Mechanical Engineering', headOfDepartment: 'Dr. Amit Singh', studentCount: 700 }
//       ];

//       for (const dept of depts) {
//         departmentsData.push({
//           ...dept,
//           collegeId: college._id,
//           establishedYear: college.establishedYear + 5
//         });
//       }

//       // Events
//       eventsData.push({
//         collegeId: college._id,
//         title: 'Tech Fest 2024',
//         description: 'Annual technical festival',
//         eventDate: new Date('2024-03-15'),
//         location: `${college.shortName} Campus`,
//         category: 'technical',
//         isActive: true
//       });
//     }

//     const departments = await Department.insertMany(departmentsData);
//     console.log(`✅ Inserted ${departments.length} departments`);

//     // Create faculty
//     for (const dept of departments) {
//       for (let i = 0; i < 5; i++) {
//         facultyData.push({
//           collegeId: dept.collegeId,
//           name: `Dr. Faculty ${i + 1}`,
//           designation: 'Professor',
//           department: dept.name,
//           email: `faculty${i}@college.edu`,
//           researchAreas: ['Research Area 1', 'Research Area 2'],
//           experienceYears: 10 + i
//         });
//       }
//     }

//     const faculty = await Faculty.insertMany(facultyData);
//     console.log(`✅ Inserted ${faculty.length} faculty members`);

//     const events = await Event.insertMany(eventsData);
//     console.log(`✅ Inserted ${events.length} events`);

//     // Sample users and posts
//     const usersData = [
//       { id: 'user1', email: 'student1@example.com', firstName: 'Arjun', lastName: 'Sharma', collegeId: colleges[0]._id },
//       { id: 'user2', email: 'student2@example.com', firstName: 'Priya', lastName: 'Patel', collegeId: colleges[1]._id }
//     ];

//     const users = await User.insertMany(usersData);
//     console.log(`✅ Inserted ${users.length} users`);

//     const postsData = [
//       { userId: 'user1', collegeId: colleges[0]._id, content: 'Excited about tech fest!', likes: 15 },
//       { userId: 'user2', collegeId: colleges[1]._id, content: 'Great placement season!', likes: 23 }
//     ];

//     const posts = await StudentPost.insertMany(postsData);
//     console.log(`✅ Inserted ${posts.length} posts`);

//     // Seed sample groups
//     const sampleGroups = [
//       {
//         collegeId: colleges[0]._id,
//         name: 'CSE 2024 Batch',
//         description: 'Computer Science Engineering, Class of 2024',
//         createdBy: users[0].id,
//         members: [users[0].id]
//       },
//       {
//         collegeId: colleges[0]._id,
//         name: 'Robotics Club',
//         description: 'All about robotics and automation',
//         createdBy: users[1].id,
//         members: [users[1].id]
//       }
//     ];
//     const groups = await Group.insertMany(sampleGroups);
//     console.log(`✅ Inserted ${groups.length} groups`);

//     // Seed sample group messages
//     const sampleMessages = [
//       {
//         groupId: groups[0]._id,
//         userId: users[0].id,
//         content: 'Welcome to the CSE 2024 group!'
//       },
//       {
//         groupId: groups[1]._id,
//         userId: users[1].id,
//         content: 'Robotics Club meeting this Friday!'
//       }
//     ];
//     await GroupMessage.insertMany(sampleMessages);
//     console.log('✅ Inserted sample group messages');

//     // Seed placement stats for each department for the last 5 years
//     const currentYear = new Date().getFullYear();
//     const placementStatsData = [];
//     for (const dept of departments) {
//       for (let i = 0; i < 5; i++) {
//         const year = currentYear - i;
//         placementStatsData.push({
//           collegeId: dept.collegeId,
//           departmentId: dept._id,
//           year,
//           meanPackage: 10 + Math.random() * 5, // LPA
//           medianPackage: 9 + Math.random() * 4,
//           averagePackage: 10 + Math.random() * 4,
//           highestPackage: 20 + Math.random() * 10,
//           lowestPackage: 5 + Math.random() * 2,
//           totalOffers: 100 + Math.floor(Math.random() * 50),
//           studentsPlaced: 90 + Math.floor(Math.random() * 10),
//         });
//       }
//     }
//     await PlacementStats.insertMany(placementStatsData);
//     console.log(`✅ Inserted placement stats for ${departments.length} departments over 5 years`);

//     console.log('🎉 Database seeding completed!');

//   } catch (error) {
//     console.error('❌ Error seeding database:', error);
//     throw error;
//   }
// }
















// seedDatabase.ts (ESM)
import mongoose from 'mongoose';
import fs from 'fs/promises';
import path from 'path';
import {
  College,
  Faculty,
  Department,
  Company,
  CollegeRecruiter,
  Event,
  StudentPost,
  User,
  Group,
  GroupMessage,
  PlacementStats
} from './models/index.js';

const DATA_DIR = path.resolve(process.cwd(), 'seed-data');

async function loadJSON<T = any>(filename: string): Promise<T> {
  const filePath = path.join(DATA_DIR, filename);
  const raw = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(raw);
}

// Fallback templates if a college doesn't define custom data
const FALLBACK_DEPTS = [
  { name: 'Computer Science and Engineering', headOfDepartment: 'Dr. Rajesh Kumar', studentCount: 800 },
  { name: 'Electrical Engineering', headOfDepartment: 'Dr. Priya Sharma', studentCount: 600 },
  { name: 'Mechanical Engineering', headOfDepartment: 'Dr. Amit Singh', studentCount: 700 }
];

const FALLBACK_EVENTS = (shortName: string) => ([
  {
    title: `${shortName} Tech Fest`,
    description: 'Annual technical festival',
    eventDate: new Date(`${new Date().getFullYear()}-03-15`),
    location: `${shortName} Campus`,
    category: 'technical',
    isActive: true
  }
]);

function makeAutoFaculty(collegeId: any, deptName: string, count = 5) {
  const arr = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      collegeId,
      name: `Dr. ${deptName} Prof ${i + 1}`,
      designation: 'Professor',
      department: deptName,
      email: `${deptName.toLowerCase().replace(/\s+/g, '')}.${i + 1}@college.edu`,
      researchAreas: ['Area 1', 'Area 2'],
      experienceYears: 8 + i
    });
  }
  return arr;
}

export async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');

    // 0) Wipe collections
    await Promise.all([
      College.deleteMany({}),
      Faculty.deleteMany({}),
      Department.deleteMany({}),
      Company.deleteMany({}),
      CollegeRecruiter.deleteMany({}),
      Event.deleteMany({}),
      StudentPost.deleteMany({}),
      User.deleteMany({}),
      Group.deleteMany({}),
      GroupMessage.deleteMany({}),
      PlacementStats.deleteMany({})
    ]);

    // 1) Load JSON (PER-COLLEGE data lives in colleges.json)
    const collegesData = await loadJSON<any[]>('colleges.json');
    const companiesData = await loadJSON<any[]>('companies.json');

    // 2) Insert base colleges
    const colleges = await College.insertMany(
      collegesData.map(c => ({
        name: c.name,
        shortName: c.shortName,
        location: c.location,
        state: c.state,
        city: c.city,
        establishedYear: c.establishedYear,
        type: c.type,
        logoUrl: c.logoUrl,
        bannerUrl: c.bannerUrl,
        studentCount: c.studentCount,
        nirfRank: c.nirfRank,
        nirfScore: c.nirfScore,
        description: c.description,
        website: c.website,
        contactEmail: c.contactEmail
      }))
    );
    console.log(`✅ Inserted ${colleges.length} colleges`);

    // Build quick lookup
    const collegeByName = new Map(colleges.map(c => [c.name, c]));
    const collegeByShort = new Map(colleges.map(c => [c.shortName, c]));

    // 3) Insert companies
    const companies = await Company.insertMany(companiesData);
    console.log(`✅ Inserted ${companies.length} companies`);

    // 4) Per-college: departments, events, faculty, placements
    const allDepartments: any[] = [];
    const allEvents: any[] = [];
    const allFaculty: any[] = [];
    const placementStats: any[] = [];

    for (const c of collegesData) {
      const collegeDoc =
        collegeByName.get(c.name) ||
        collegeByShort.get(c.shortName);

      if (!collegeDoc) {
        console.warn(`⚠️ Skipping unknown college in JSON: ${c.name}`);
        continue;
      }

      // 4a) Departments (custom or fallback)
      const customDepts = Array.isArray(c.departments) && c.departments.length ? c.departments : FALLBACK_DEPTS;
      const deptDocs = customDepts.map(d => ({
        name: d.name,
        headOfDepartment: d.headOfDepartment ?? 'TBD',
        studentCount: d.studentCount ?? 300,
        establishedYear: d.establishedYear ?? (collegeDoc.establishedYear + 5),
        collegeId: collegeDoc._id
      }));
      const insertedDepts = await Department.insertMany(deptDocs);
      allDepartments.push(...insertedDepts);

      // Make a map for placements/faculty
      const deptIdByName = new Map(insertedDepts.map(d => [d.name, d._id]));

      // 4b) Events (custom or fallback)
      const customEvents = Array.isArray(c.events) && c.events.length ? c.events : FALLBACK_EVENTS(collegeDoc.shortName);
      const eventDocs = customEvents.map(e => ({
        collegeId: collegeDoc._id,
        title: e.title,
        description: e.description,
        eventDate: e.eventDate ? new Date(e.eventDate) : new Date(),
        location: e.location ?? `${collegeDoc.shortName} Campus`,
        category: e.category ?? 'general',
        isActive: e.isActive ?? true
      }));
      const insertedEvents = await Event.insertMany(eventDocs);
      allEvents.push(...insertedEvents);

      // 4c) Faculty (custom list or auto-generate per dept)
      if (Array.isArray(c.faculty) && c.faculty.length) {
        const fdocs = c.faculty.map((f: any) => ({
          collegeId: collegeDoc._id,
          name: f.name,
          designation: f.designation ?? 'Professor',
          department: f.department,
          email: f.email ?? `${f.name.toLowerCase().replace(/\s+/g, '.')}@college.edu`,
          researchAreas: f.researchAreas ?? ['Area 1'],
          experienceYears: f.experienceYears ?? 10
        }));
        const finserted = await Faculty.insertMany(fdocs);
        allFaculty.push(...finserted);
      } else {
        // Auto faculty per dept
        for (const d of insertedDepts) {
          allFaculty.push(...makeAutoFaculty(collegeDoc._id, d.name, 5));
        }
      }

      // 4d) Placement stats: support two shapes
      //   Option A (preferred): c.placements = { "<Dept Name>": [{year, meanPackage, ...}, ...], ... }
      //   Option B: c.placementYears = N -> auto-generate N recent years for all depts
      if (c.placements && typeof c.placements === 'object') {
        for (const [deptName, years] of Object.entries(c.placements)) {
          const deptId = deptIdByName.get(deptName);
          if (!deptId) {
            console.warn(`⚠️ Placement dept not found, creating on-the-fly: ${deptName} @ ${c.shortName}`);
            const created = await Department.create({
              name: deptName,
              headOfDepartment: 'TBD',
              studentCount: 300,
              establishedYear: collegeDoc.establishedYear + 7,
              collegeId: collegeDoc._id
            });
            deptIdByName.set(deptName, created._id);
          }
          for (const y of (years as any[])) {
            placementStats.push({
              collegeId: collegeDoc._id,
              departmentId: deptIdByName.get(deptName),
              year: y.year,
              meanPackage: y.meanPackage,
              medianPackage: y.medianPackage,
              averagePackage: y.averagePackage,
              highestPackage: y.highestPackage,
              lowestPackage: y.lowestPackage,
              totalOffers: y.totalOffers,
              studentsPlaced: y.studentsPlaced
            });
          }
        }
      } else {
        // Auto-generate (default 5 years)
        const years = Number.isInteger(c.placementYears) ? c.placementYears : 5;
        const currentYear = new Date().getFullYear();
        for (const d of insertedDepts) {
          for (let i = 0; i < years; i++) {
            const y = currentYear - i;
            placementStats.push({
              collegeId: collegeDoc._id,
              departmentId: d._id,
              year: y,
              meanPackage: 10 + Math.random() * 5,
              medianPackage: 9 + Math.random() * 4,
              averagePackage: 10 + Math.random() * 4,
              highestPackage: 20 + Math.random() * 10,
              lowestPackage: 5 + Math.random() * 2,
              totalOffers: 100 + Math.floor(Math.random() * 50),
              studentsPlaced: 90 + Math.floor(Math.random() * 10)
            });
          }
        }
      }
    }

    // Insert auto faculty if any were queued
    if (allFaculty.length) {
      await Faculty.insertMany(allFaculty);
      console.log(`✅ Inserted ${allFaculty.length} faculty members`);
    }

    // Insert placements
    if (placementStats.length) {
      await PlacementStats.insertMany(placementStats);
      console.log(`✅ Inserted ${placementStats.length} placement records`);
    }

    // 5) Sample users & groups (unchanged; still just for demo)
    const collegesArr = Array.from(colleges);
    const users = await User.insertMany([
      { id: 'user1', email: 'student1@example.com', firstName: 'Arjun', lastName: 'Sharma', collegeId: collegesArr[0]._id },
      { id: 'user2', email: 'student2@example.com', firstName: 'Priya', lastName: 'Patel', collegeId: collegesArr[1]._id }
    ]);

    await StudentPost.insertMany([
      { userId: 'user1', collegeId: collegesArr[0]._id, content: 'Excited about tech fest!', likes: 15 },
      { userId: 'user2', collegeId: collegesArr[1]._id, content: 'Great placement season!', likes: 23 }
    ]);

    const groups = await Group.insertMany([
      {
        collegeId: collegesArr[0]._id,
        name: 'CSE 2024 Batch',
        description: 'Computer Science Engineering, Class of 2024',
        createdBy: users[0].id,
        members: [users[0].id]
      },
      {
        collegeId: collegesArr[0]._id,
        name: 'Robotics Club',
        description: 'All about robotics and automation',
        createdBy: users[1].id,
        members: [users[1].id]
      }
    ]);

    await GroupMessage.insertMany([
      { groupId: groups[0]._id, userId: users[0].id, content: 'Welcome to the CSE 2024 group!' },
      { groupId: groups[1]._id, userId: users[1].id, content: 'Robotics Club meeting this Friday!' }
    ]);

    console.log('🎉 Database seeding completed!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}
