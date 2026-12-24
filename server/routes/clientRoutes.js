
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

router.post("/register-client", async (req, res) => {
  const {
    full_name,
    email,
    password,
    company_name,
    company_website,
    phone,
    country,
    company_size,
    help_required,
  } = req.body;

  if (!full_name || !email || !password || !company_name) {
    return res.status(400).json({
      message: "Name, email, password and company name are required.",
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      message: "Password must be at least 8 characters.",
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
       VALUES (?, ?, ?, 'client')`,
      [full_name, email, password_hash]
    );

    await connection.execute(
      `INSERT INTO clients
       (user_id, company_name, company_website, phone,
        country, company_size, help_required)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        userResult.insertId,
        company_name,
        company_website || null,
        phone || null,
        country || null,
        company_size || null,
        help_required || null,
      ]
    );

    await connection.commit();

    res.status(201).json({
      message: "Client registered successfully!",
    });
  } catch (error) {
    if (connection) await connection.rollback();

    console.error("Client registration error:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "This email is already registered.",
      });
    }

    res.status(500).json({
      message: "Client registration failed.",
    });
  } finally {
    if (connection) connection.release();
  }
});

module.exports = router;
