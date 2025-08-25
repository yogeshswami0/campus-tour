import dotenv from 'dotenv';
dotenv.config();

import connectDB from './db-mongo.js';
import { seedDatabase } from './seed-database.js';

async function runSeed() {
  try {
    console.log('🚀 Connecting to MongoDB and seeding database...');
    
    // Connect to MongoDB
    await connectDB();
    
    // Seed the database
    await seedDatabase();
    
    console.log('✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    process.exit(1);
  }
}

runSeed();
