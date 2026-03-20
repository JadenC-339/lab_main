/**
 * ============================================================
 *  MAIN LAB — Student Information Server
 *  Node.js + Express | Port 3000
 * ============================================================
 *  Routes:
 *    GET  /          → Welcome message
 *    GET  /about     → Student name, roll number, course
 *    GET  /contact   → Email / contact info
 *    POST /register  → 201 Created
 *    PUT  /update    → 200 Updated
 *
 *  Middleware : Morgan (request logging)
 *  Dev Tool   : Nodemon
 * ============================================================
 */

const express = require("express");
const morgan = require("morgan");
const path = require("path");

const app = express();
const PORT = 3000;

// ── Student Data ──────────────────────────────────────────────
const student = {
  name: "Jaden Coelho",
  rollNo: "10648",
  course: "Computer Engineering",
  year: "Second Year (SE)",
  email: "jadenscoelho@gmail.com",
  phone: "+91 9833645033",
};

// ── Middleware ────────────────────────────────────────────────
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ── Routes ────────────────────────────────────────────────────

// GET /  — Welcome
app.get("/", (req, res) => {
  res.render("index", { student });
});

// GET /about  — Student info
app.get("/about", (req, res) => {
  res.render("about", { student });
});

// GET /contact  — Contact info
app.get("/contact", (req, res) => {
  res.render("contact", { student });
});

// POST /register  — 201 Created
app.post("/register", (req, res) => {
  const { name, rollNo, course } = req.body;

  if (!name || !rollNo || !course) {
    return res.status(400).json({ status: 400, message: "name, rollNo, and course are required." });
  }

  return res.status(201).json({
    status: 201,
    message: "Student registered successfully.",
    data: { name, rollNo, course, registeredAt: new Date().toISOString() },
  });
});

// PUT /update  — 200 Updated
app.put("/update", (req, res) => {
  const updates = req.body;

  if (!updates || Object.keys(updates).length === 0) {
    return res.status(400).json({ status: 400, message: "No fields provided to update." });
  }

  return res.status(200).json({
    status: 200,
    message: "Student information updated successfully.",
    updatedFields: Object.keys(updates),
    data: updates,
    updatedAt: new Date().toISOString(),
  });
});

// 404
app.use((req, res) => {
  res.status(404).render("notfound", { path: req.path });
});

// ── Start ─────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log("\n╔══════════════════════════════════════╗");
  console.log("║   MAIN LAB — Student Info Server     ║");
  console.log("╠══════════════════════════════════════╣");
  console.log(`║  ✓  Running → http://localhost:${PORT}   ║`);
  console.log("╠══════════════════════════════════════╣");
  console.log("║  GET  /           Welcome            ║");
  console.log("║  GET  /about      Student Info       ║");
  console.log("║  GET  /contact    Contact Info       ║");
  console.log("║  POST /register   201 Created        ║");
  console.log("║  PUT  /update     200 Updated        ║");
  console.log("╚══════════════════════════════════════╝\n");
});