const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
  console.log('🔍 Testing MongoDB Connection...');
  
  try {
    console.log('🔄 Connecting...');
    
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      family: 4,
      retryWrites: true,
      w: 'majority'
    });
    
    console.log('✅ SUCCESS! Connected to MongoDB! 🎉');
    console.log('📊 Database:', mongoose.connection.db.databaseName);
    console.log('📍 Host:', mongoose.connection.host);
    
    await mongoose.disconnect();
    console.log('✅ Test complete!');
    console.log('\n🚀 Now run: npm run dev');
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.log('\n💡 Check your .env file:');
    console.log('1. Use mongodb:// (NOT mongodb+srv://)');
    console.log('2. Add &family=4 at the end');
    console.log('3. Check username and password');
  }
}

testConnection();