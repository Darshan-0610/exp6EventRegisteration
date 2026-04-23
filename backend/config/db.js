// config/db.js
// ─────────────────────────────────────────────────────────────────────────────
//  Mongoose connection helper.
//  Called once at startup; Mongoose maintains the connection pool internally.
// ─────────────────────────────────────────────────────────────────────────────

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // fail fast if Atlas is unreachable
      socketTimeoutMS: 45000,
    });
    console.log(`✅  MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌  MongoDB connection failed: ${error.message}`);
    process.exit(1); // crash & let process manager restart
  }
};

// Log connection-lifecycle events for visibility
mongoose.connection.on("disconnected", () =>
  console.warn("⚠️   MongoDB disconnected – attempting reconnect…")
);
mongoose.connection.on("reconnected", () =>
  console.log("🔄  MongoDB reconnected.")
);

module.exports = connectDB;
