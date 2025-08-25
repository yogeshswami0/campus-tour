import mongoose from 'mongoose';

// MongoDB connection configuration
const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.error('❌ MONGODB_URI environment variable is required!');
      console.error('📋 Please follow these steps to set up your MongoDB database:');
      console.error('   1. Go to https://cloud.mongodb.com/');
      console.error('   2. Create a free account and new cluster');
      console.error('   3. Create database user and get connection string');
      console.error('   4. Add it to your backend/.env file as MONGODB_URI=your_connection_string');
      console.error('   5. Run: npm run dev (to start the server)');
      process.exit(1);
    }

    console.log('🚀 Connecting to MongoDB...');
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      dbName: 'campus_tour_platform'
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    
    // Initialize with sample data if database is empty
    await initializeSampleData();
    
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Initialize sample data for development
const initializeSampleData = async () => {
  try {
    const { College } = await import('./models/index.js');
    
    // Check if we already have colleges
    const existingColleges = await College.countDocuments();
    if (existingColleges > 0) {
      console.log(`📊 Database already has ${existingColleges} colleges`);
      return;
    }

    console.log('🌱 Initializing sample college data...');
    
    const sampleColleges = [
      {
        name: 'Indian Institute of Technology Delhi',
        shortName: 'IIT Delhi',
        location: 'Hauz Khas, New Delhi',
        state: 'Delhi',
        city: 'New Delhi',
        establishedYear: 1961,
        type: 'Public',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/en/f/fd/Indian_Institute_of_Technology_Delhi_Logo.svg',
        bannerUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
        studentCount: 8000,
        nirfRank: 2,
        nirfScore: '88.96',
        description: 'IIT Delhi is one of the premier engineering institutions in India, known for its excellence in technical education and research.',
        website: 'https://home.iitd.ac.in/',
        contactEmail: 'info@iitd.ac.in'
      },
      {
        name: 'Indian Institute of Technology Bombay',
        shortName: 'IIT Bombay',
        location: 'Powai, Mumbai',
        state: 'Maharashtra',
        city: 'Mumbai',
        establishedYear: 1958,
        type: 'Public',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/en/1/1d/Indian_Institute_of_Technology_Bombay_Logo.svg',
        bannerUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
        studentCount: 10000,
        nirfRank: 1,
        nirfScore: '90.04',
        description: 'IIT Bombay is the top-ranked engineering institution in India, renowned for its cutting-edge research and innovation.',
        website: 'https://www.iitb.ac.in/',
        contactEmail: 'info@iitb.ac.in'
      },

      {
  name: 'National Institute of Technology Jamshedpur',
  shortName: 'NIT Jamshedpur',
  location: 'Adityapur, Jamshedpur',
  state: 'Jharkhand',
  city: 'Jamshedpur',
  establishedYear: 1960,
  type: 'Public',
  logoUrl: 'https://upload.wikimedia.org/wikipedia/en/2/26/NIT_Jamshedpur_logo.png',
  bannerUrl: 'https://images.collegedunia.com/public/college_data/images/appImage/1507798627cover.jpg',
  studentCount: 6000,
  nirfRank: 90,
  nirfScore: '45.36',
  description: 'National Institute of Technology Jamshedpur is one of the premier technical institutes in India, known for its excellence in engineering education, research, and innovation.',
  website: 'https://www.nitjsr.ac.in/',
  contactEmail: 'info@nitjsr.ac.in'
},

      {
        name: 'National Institute of Technology Tiruchirappalli',
        shortName: 'NIT Trichy',
        location: 'Tiruchirappalli',
        state: 'Tamil Nadu',
        city: 'Tiruchirappalli',
        establishedYear: 1964,
        type: 'Public',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/en/e/ec/NIT_Trichy_Logo.png',
        bannerUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
        studentCount: 7500,
        nirfRank: 8,
        nirfScore: '72.14',
        description: 'NIT Trichy is one of the leading National Institutes of Technology in India, known for its academic excellence.',
        website: 'https://www.nitt.edu/',
        contactEmail: 'info@nitt.edu'
      },
      {
        name: 'Indian Institute of Science',
        shortName: 'IISc Bangalore',
        location: 'Bangalore',
        state: 'Karnataka',
        city: 'Bangalore',
        establishedYear: 1909,
        type: 'Public',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/en/9/91/Indian_Institute_of_Science_Logo.svg',
        bannerUrl: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
        studentCount: 3500,
        nirfRank: 1,
        nirfScore: '91.26',
        description: 'IISc is India\'s premier institution for advanced scientific and technological research and education.',
        website: 'https://iisc.ac.in/',
        contactEmail: 'info@iisc.ac.in'
      },
      {
        name: 'Delhi University',
        shortName: 'DU',
        location: 'Delhi',
        state: 'Delhi',
        city: 'New Delhi',
        establishedYear: 1922,
        type: 'Public',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/en/0/0c/University_of_Delhi.svg',
        bannerUrl: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
        studentCount: 132000,
        nirfRank: 11,
        nirfScore: '68.77',
        description: 'University of Delhi is one of the largest universities in India, offering diverse undergraduate and postgraduate programs.',
        website: 'https://www.du.ac.in/',
        contactEmail: 'info@du.ac.in'
      }
    ];

    await College.insertMany(sampleColleges);
    console.log(`✅ Inserted ${sampleColleges.length} sample colleges`);
    
  } catch (error) {
    console.error('❌ Error initializing sample data:', error);
  }
};

export default connectDB;
