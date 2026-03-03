const express = require("express");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ── Database Pool ─────────────────────────────────────────────
const pool = mysql.createPool({
  host:     process.env.DB_HOST || "localhost",
  user:     process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "serviceme_db",
  waitForConnections: true,
  connectionLimit: 10,
});

const JWT_SECRET = process.env.JWT_SECRET || "serviceme_premium_2025";

// ── Auth Middleware ───────────────────────────────────────────
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") return res.status(403).json({ error: "Admins only" });
  next();
};

// ── Health Check ─────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ message: "🔧 ServiceMe Premium API is running!", version: "2.0.0" });
});

// ── AUTH ROUTES ───────────────────────────────────────────────

// Register
app.post("/api/register", async (req, res) => {
  const { name, email, phone, password, role } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: "name, email and password are required" });
  try {
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      "INSERT INTO users (name, email, phone, password, role) VALUES (?,?,?,?,?)",
      [name, email, phone || null, hashed, role || "customer"]
    );
    const token = jwt.sign(
      { id: result.insertId, name, email, role: role || "customer" },
      JWT_SECRET, { expiresIn: "7d" }
    );
    res.status(201).json({ token, user: { id: result.insertId, name, email, role } });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY")
      return res.status(400).json({ error: "Email already registered" });
    res.status(500).json({ error: err.message });
  }
});

// Login
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "Email and password required" });
  try {
    const [rows] = await pool.execute("SELECT * FROM users WHERE email = ?", [email]);
    if (!rows.length) return res.status(401).json({ error: "Invalid credentials" });
    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: "Invalid credentials" });
    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role },
      JWT_SECRET, { expiresIn: "7d" }
    );
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get current user
app.get("/api/me", auth, async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT id, name, email, phone, role, rating, jobs_done, verified, created_at FROM users WHERE id = ?",
      [req.user.id]
    );
    if (!rows.length) return res.status(404).json({ error: "User not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── SERVICES ROUTES ───────────────────────────────────────────

// Get all services
app.get("/api/services", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM services WHERE active = 1 ORDER BY name");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single service
app.get("/api/services/:id", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM services WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: "Service not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── BOOKING ROUTES ────────────────────────────────────────────

// Create booking
app.post("/api/bookings", auth, async (req, res) => {
  const { service_id, service_name, date, time, address, area, phone, notes, urgency } = req.body;
  if (!date || !address || !service_name)
    return res.status(400).json({ error: "date, address and service_name are required" });
  try {
    const bookingRef = "SM" + Math.floor(Math.random() * 90000 + 10000);
    const [result] = await pool.execute(
      `INSERT INTO bookings 
       (user_id, service_id, service_name, date, time, address, area, phone, notes, urgency, status, booking_ref)
       VALUES (?,?,?,?,?,?,?,?,?,?,'pending',?)`,
      [req.user.id, service_id || null, service_name, date, time || null,
       address, area || null, phone || null, notes || null, urgency || "normal", bookingRef]
    );
    res.status(201).json({ id: result.insertId, booking_ref: bookingRef, message: "Booking created!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get my bookings (customer)
app.get("/api/bookings", auth, async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT b.*, u.name AS technician_name 
       FROM bookings b 
       LEFT JOIN users u ON b.technician_id = u.id 
       WHERE b.user_id = ? 
       ORDER BY b.created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update booking status
app.patch("/api/bookings/:id", auth, async (req, res) => {
  const { status, technician_id } = req.body;
  try {
    await pool.execute(
      "UPDATE bookings SET status = ?, technician_id = COALESCE(?, technician_id) WHERE id = ?",
      [status, technician_id || null, req.params.id]
    );
    res.json({ message: "Booking updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── PROVIDER ROUTES ───────────────────────────────────────────

// Get all providers (public)
app.get("/api/providers", async (req, res) => {
  try {
    const { service } = req.query;
    let query = "SELECT id, name, service_type, rating, jobs_done, verified, area, price_per_hour FROM users WHERE role = 'vendor'";
    const params = [];
    if (service) { query += " AND service_type = ?"; params.push(service); }
    query += " ORDER BY rating DESC";
    const [rows] = await pool.execute(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Provider: get available jobs
app.get("/api/provider/jobs", auth, async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT b.*, u.name AS customer_name, u.phone AS customer_phone
       FROM bookings b
       JOIN users u ON b.user_id = u.id
       WHERE b.status = 'pending' AND b.technician_id IS NULL
       ORDER BY b.urgency DESC, b.created_at ASC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Provider: accept job
app.post("/api/provider/jobs/:id/accept", auth, async (req, res) => {
  try {
    await pool.execute(
      "UPDATE bookings SET technician_id = ?, status = 'confirmed' WHERE id = ? AND status = 'pending'",
      [req.user.id, req.params.id]
    );
    res.json({ message: "Job accepted!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── ADMIN ROUTES ──────────────────────────────────────────────

// Admin: get all bookings
app.get("/api/admin/bookings", auth, adminOnly, async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT b.*, 
              c.name AS customer_name, c.email AS customer_email,
              t.name AS technician_name
       FROM bookings b
       JOIN users c ON b.user_id = c.id
       LEFT JOIN users t ON b.technician_id = t.id
       ORDER BY b.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: get all users
app.get("/api/admin/users", auth, adminOnly, async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT id, name, email, phone, role, verified, created_at FROM users ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: verify provider
app.patch("/api/admin/providers/:id/verify", auth, adminOnly, async (req, res) => {
  try {
    await pool.execute("UPDATE users SET verified = 1 WHERE id = ? AND role = 'vendor'", [req.params.id]);
    res.json({ message: "Provider verified!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: platform stats
app.get("/api/admin/stats", auth, adminOnly, async (req, res) => {
  try {
    const [[{ total_bookings }]] = await pool.execute("SELECT COUNT(*) AS total_bookings FROM bookings");
    const [[{ total_users }]]    = await pool.execute("SELECT COUNT(*) AS total_users FROM users WHERE role = 'customer'");
    const [[{ total_providers }]]= await pool.execute("SELECT COUNT(*) AS total_providers FROM users WHERE role = 'vendor'");
    const [[{ total_revenue }]]  = await pool.execute("SELECT COALESCE(SUM(total_amount),0) AS total_revenue FROM bookings WHERE status = 'done'");
    res.json({ total_bookings, total_users, total_providers, total_revenue });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── REVIEWS ROUTES ────────────────────────────────────────────

// Submit review
app.post("/api/reviews", auth, async (req, res) => {
  const { booking_id, technician_id, rating, comment } = req.body;
  if (!rating) return res.status(400).json({ error: "Rating is required" });
  try {
    await pool.execute(
      "INSERT INTO reviews (booking_id, user_id, technician_id, rating, comment) VALUES (?,?,?,?,?)",
      [booking_id || null, req.user.id, technician_id || null, rating, comment || null]
    );
    // Update technician average rating
    if (technician_id) {
      await pool.execute(
        "UPDATE users SET rating = (SELECT ROUND(AVG(rating),1) FROM reviews WHERE technician_id = ?) WHERE id = ?",
        [technician_id, technician_id]
      );
    }
    res.json({ message: "Review submitted!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── START SERVER ──────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 ServiceMe Premium API running on http://localhost:${PORT}`);
  console.log(`📊 Admin stats:    GET  /api/admin/stats`);
  console.log(`📅 All bookings:   GET  /api/admin/bookings`);
  console.log(`👥 All users:      GET  /api/admin/users\n`);
});

module.exports = app;
