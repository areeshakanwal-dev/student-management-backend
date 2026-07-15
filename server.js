// import dns from "node:dns/promises";
// dns.setServers(["8.8.8.8","1.1.1.1"])

const dns = require('node:dns/promises');
dns.setServers(['8.8.8.8', '1.1.1.1']);



const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/ping', (req, res) => {
  res.json({ 
    message: 'Server is running! 🚀', 
    timestamp: new Date() 
  });
});

// ===== IMPORTANT: These lines were missing! =====
// Auth routes (register, login)
app.use('/api/auth', require('./routes/authRoutes'));

// Student routes (CRUD operations)
app.use('/api/students', require('./routes/studentRoutes'));
// ================================================

// Error handler
const errorHandler = require('./middleware/error');
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});

// const express = require('express');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db');

// dotenv.config();
// connectDB();

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.get('/ping', (req, res) => {
//   res.json({ 
//     message: 'Server is running! 🚀', 
//     timestamp: new Date() 
//   });
// });

// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/students', require('./routes/studentRoutes'));

// const errorHandler = require('./middleware/error');
// app.use(errorHandler);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`✅ Server running on port ${PORT}`);
//   console.log(`📍 http://localhost:${PORT}`);
// });