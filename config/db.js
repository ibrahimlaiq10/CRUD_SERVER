import mongoose from 'mongoose';
import dotenv from 'dotenv'; // Import dotenv

// Load environment variables
dotenv.config();




    // Connect using the environment variable
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;