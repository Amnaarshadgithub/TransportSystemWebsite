// db.js
const mysql = require("mysql2");
const dotenv = require("dotenv");

dotenv.config(); // Load .env variables

// Create a MySQL connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,       // e.g., "localhost"
  user: process.env.DB_USER,       // your MySQL username
  password: process.env.DB_PASSWORD, // your MySQL password
  database: process.env.DB_NAME,     // your database name
  port: process.env.DB_PORT || 3308 // default MySQL port
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection error:", err);
    return;
  }
  console.log("✅ MySQL connected successfully");
});

module.exports = db;
