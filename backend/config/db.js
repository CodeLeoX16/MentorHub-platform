// Purpose: Defines Db configuration.
// Flow: Reads environment or static settings and exports values used during startup.

// CLI Usage:
//   node db.js
//   node db.js --help
//   node db.js --status
//   DB_URL="mongodb://localhost:27017/mydb" node db.js

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log("Usage: node db.js [--help | -h] [--status]");
  process.exit(0);
}

const mongoose = require("mongoose");

const config = require(".");

if (args.includes("--status")) {
  console.log("DB_URL:", config.DB_URL);
  console.log("strictQuery:", true);
}

mongoose.set("strictQuery", true);

mongoose   
  .connect(config.DB_URL)
  .then(() => {   
    console.log("Mongoose connection done");
  })
  .catch((e) => {
    console.log("Mongoose connection error");
    console.error(e);
  });

mongoose.connection.on("connected", () => {
  console.log("Mongoose default connection open to " + config.DB_URL);
});

mongoose.connection.on("error", (err) => {
  console.error("Mongoose default connection error: " + err);
});

mongoose.connection.on("disconnected", () => {
  console.log("Mongoose default connection disconnected");
});

process.on("SIGINT", () => {
  process.exit(0);
});

module.exports = mongoose.connection;