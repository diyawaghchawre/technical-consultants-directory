
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const clientRoutes = require("./routes/clientRoutes");
console.log("Auth routes loaded successfully");

const app = express();

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});
app.use("/api/auth", authRoutes);
app.use("/api/clients", clientRoutes);
app.get("/api/clients/test", (req, res) => {
  res.json({ message: "Client route working!" });
});
app.post("/api/auth/register-consultant", (req, res) => {
  res.json({ message: "Consultant route is working!" });
});

// MySQL database connection
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
});

// Test route
app.get("/api/health", async (req, res) => {
  try {
    await db.query("SELECT 1");
    res.json({
      message: "TechBridge backend and database connected successfully!",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Database connection failed",
    });
  }
});

// Start server

const PORT = process.env.PORT || 5001;

const server = app.listen(PORT, "127.0.0.1", () => {
  console.log(`TechBridge backend running on port ${PORT}`);
});

server.on("close", () => {
  console.log("Server closed!");
});

server.on("error", (err) => {
  console.error("Server error:", err);
});