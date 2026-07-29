// Step 1: Load environment variables
console.log('Loading environment variables...');
const dotenv = require('dotenv');
dotenv.config();

// 1) HANDLE UNCAUGHT EXCEPTIONS GLOBALLY
process.on('uncaughtException', (err) => {
  console.error('❌ UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.error(err.name, err.message);
  console.error(err.stack);
  process.exit(1);
});

// Step 2: Create Express app
const app = require('./app');

// Step 3: Connect MongoDB helper import
const connectDB = require('./config/db');

const port = process.env.PORT || 5050;

// Initialize database and start HTTP server
const startServer = async () => {
  try {
    // Step 4: Connecting to MongoDB Atlas
    console.log('Connecting to MongoDB Atlas...');
    await connectDB();

    // Step 5: Start Express Server
    console.log('Starting Express Server...');
    const server = app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

    // 2) HANDLE UNHANDLED PROMISE REJECTIONS GLOBALLY
    process.on('unhandledRejection', (err) => {
      console.error('❌ UNHANDLED REJECTION! 💥 Shutting down gracefully...');
      console.error(err.name, err.message);
      server.close(() => {
        process.exit(1);
      });
    });
  } catch (error) {
    console.error(`❌ Server startup failed: ${error.message}`);
    process.exit(1);
  }
};

startServer();
