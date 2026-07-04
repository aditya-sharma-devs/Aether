const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nexusai', {
      serverSelectionTimeoutMS: 2000 // Timeout fast if MongoDB isn't running locally
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    global.dbConnected = true;
  } catch (error) {
    console.log('\n===============================================================');
    console.log(`⚠️  [DATABASE FALLBACK] MongoDB connection failed: ${error.message}`);
    console.log('🤖  Activating In-Memory Fallback User DB for local testing!');
    console.log('===============================================================\n');
    global.dbConnected = false;
  }
};

module.exports = connectDB;
