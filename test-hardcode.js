const mongoose = require('mongoose');

// HARDCODE YOUR CONNECTION HERE (for testing only)
const MONGODB_URI = 'mongodb://areesha024_db_user:abdullah124700@studentcluster.odbsz1a.mongodb.net:27017/studentDB?retryWrites=true&w=majority&family=4';

async function test() {
  console.log('🔍 TESTING WITH HARDCODED CONNECTION');
  console.log('📡 Connection:', MONGODB_URI.replace(/:[^:@]*@/, ':****@'));
  
  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 30000,
      family: 4
    });
    console.log('✅ SUCCESS! Connected! 🎉');
    console.log('📊 Database:', mongoose.connection.db.databaseName);
    await mongoose.disconnect();
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

test();