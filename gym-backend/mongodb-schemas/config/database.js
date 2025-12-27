const mongoose = require('mongoose');

/**
 * MongoDB Connection Configuration
 * 
 * This file handles the connection to MongoDB Atlas.
 * Update the MONGODB_URI with your MongoDB Atlas connection string.
 * 
 * To get your MongoDB Atlas connection string:
 * 1. Go to https://www.mongodb.com/cloud/atlas
 * 2. Create a free account or sign in
 * 3. Create a new cluster
 * 4. Click "Connect" -> "Connect your application"
 * 5. Copy the connection string
 * 6. Replace <password> with your database password
 * 
 * Example connection string format:
 * mongodb+srv://<username>:<password>@cluster0.mongodb.net/gym-management?retryWrites=true&w=majority
 */

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/gym-management';

/**
 * Connect to MongoDB
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error(`MongoDB connection error: ${err}`);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('MongoDB reconnected');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('MongoDB connection closed through app termination');
      process.exit(0);
    });

  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

/**
 * Disconnect from MongoDB
 */
const disconnectDB = async () => {
  try {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
  } catch (error) {
    console.error(`Error closing MongoDB connection: ${error.message}`);
  }
};

module.exports = {
  connectDB,
  disconnectDB,
  mongoose
};
