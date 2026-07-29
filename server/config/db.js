const mongoose = require('mongoose');

/**
 * Connects to MongoDB Atlas database using MONGODB_URI.
 * Validates connection URI parameters and configures timeout settings.
 */
const connectDB = async () => {
  const dbURI = process.env.MONGODB_URI;

  if (!dbURI) {
    console.error('❌ Error: MONGODB_URI environment variable is missing in server/.env!');
    process.exit(1);
  }

  // Detect unreplaced template placeholders
  if (dbURI.includes('<username>') || dbURI.includes('<password>')) {
    console.error('\n❌ MongoDB Atlas configuration incomplete!');
    console.error('It looks like your server/.env file still contains placeholder credentials (<username>:<password>).\n');
    console.error('====================================================================');
    console.error('⚠️  ACTION REQUIRED: CONFIGURE MONGODB ATLAS CONNECTION STRING');
    console.error('====================================================================');
    console.error('1. Log in to MongoDB Atlas: https://www.mongodb.com/cloud/atlas');
    console.error('2. Create a Database User under "Database Access" and copy your password.');
    console.error('3. Under "Network Access", add IP address 0.0.0.0/0 (Allow Access From Anywhere).');
    console.error('4. Under "Database", click "Connect" -> "Drivers" to get your URI.');
    console.error('5. Replace <username> and <password> in server/.env with your real Atlas credentials.');
    console.error('====================================================================\n');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(dbURI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Connected Successfully (${conn.connection.host})`);
  } catch (error) {
    console.error('\n❌ MongoDB Atlas Connection Failed!');
    console.error(`Error details: ${error.message}\n`);
    console.error('====================================================================');
    console.error('⚠️  TROUBLESHOOTING MONGODB ATLAS CONNECTION');
    console.error('====================================================================');
    console.error('Common causes:');
    console.error('1. Incorrect Username/Password in server/.env');
    console.error('2. Your current IP address is not whitelisted in Atlas (Network Access -> Add 0.0.0.0/0)');
    console.error('3. Special characters in password not URL-encoded (e.g. @, #, $ should be encoded)');
    console.error('====================================================================\n');
    process.exit(1);
  }
};

module.exports = connectDB;
