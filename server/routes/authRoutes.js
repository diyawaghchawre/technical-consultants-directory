
const express = require("express");
const bcrypt = require("bcryptjs");
const mysql = require("mysql2/promise");

const router = express.Router();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
});

router.post("/register-consultant", async (req, res) => {
  const {
    full_name,
    email,
    password,
    professional_title,
    location,
    technical_skills,
    experience_years,
    professional_summary,
    github_url,
    linkedin_url,
  } = req.body;

  if (!full_name || !email || !password) {
    return res.status(400).json({
      message: "Full name, email and password are required.",
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      message: "Password must be at least 8 characters.",
    });
  }

  if (
    github_url &&
    !github_url.startsWith("https://github.com/")
  ) {
    return res.status(400).json({
      message: "Please enter a valid GitHub URL.",
    });
  }

  if (
    linkedin_url &&
    !linkedin_url.startsWith("https://www.linkedin.com/in/")
  ) {
    return res.status(400).json({
      message: "Please enter a valid LinkedIn profile URL.",
    });
  }

  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const password_hash = await bcrypt.hash(password, 10);

    const [userResult] = await connection.execute(
      `INSERT INTO users
       (full_name, email, password_hash, user_type)
       VALUES (?, ?, ?, 'consultant')`,
      [full_name, email, password_hash]
    );

    await connection.execute(
      `INSERT INTO consultants
       (user_id, professional_title, location,
        technical_skills, experience_years,
        professional_summary, github_url, linkedin_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userResult.insertId,
        professional_title || null,
        location || null,
        technical_skills || null,
        experience_years || null,
        professional_summary || null,
        github_url || null,
        linkedin_url || null,
      ]
    );

    await connection.commit();

    res.status(201).json({
      message: "Consultant registered successfully!",
    });
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Registration error:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "This email is already registered.",
      });
    }

    res.status(500).json({
      message: "Registration failed. Please try again.",
    });
  } finally {
    if (connection) connection.release();
  }
});

module.exports = router;
