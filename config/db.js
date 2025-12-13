const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // 1. The Cloud Connection String
    // I pasted your URI here. Mongoose handles the "ServerApiVersion" automatically.
    const conn = await mongoose.connect("mongodb+srv://1111:1111@pocketledgercluster.ql6rqkx.mongodb.net/pocket-ledger?retryWrites=true&w=majority&appName=PocketLedgerCLuster");

    console.log(`✅ MongoDB Connected to Cloud: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;