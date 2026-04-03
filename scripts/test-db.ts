import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env.local') });

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('MONGODB_URI not found in .env.local');
  process.exit(1);
}

console.log('Testing connection to:', uri.split('@')[1]); // Hide credentials

async function test() {
  try {
    await mongoose.connect(uri!, { serverSelectionTimeoutMS: 5000 });
    console.log('Successfully connected to MongoDB!');
    await mongoose.disconnect();
  } catch (err) {
    console.error('Connection failed:');
    console.error(err);
  }
}

test();
