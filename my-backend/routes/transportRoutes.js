// routes/transportRequests.js
const express = require("express");
const router = express.Router();
const db = require("../db"); // DB connection
const authMiddleware = require("../middleware/authMiddleware"); // ✅ Token middleware

// ✅ Save new transport request (User)
router.post("/", authMiddleware, (req, res) => {
  const userId = req.user.id; // token se mila
  const {
    name,
    cnic,
    designation,
    department,
    email,
    contact,
    route,
    transportType,
    transportFee,
  } = req.body;

  if (!cnic || !name || !route || !transportType) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const sql = `
    INSERT INTO transport_requests
    (name, cnic, designation, department, email, contact, route, transportType, transportFee, user_id, created_at, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), 'pending')
  `;

  db.query(
    sql,
    [
      name,
      cnic,
      designation,
      department,
      email,
      contact,
      route,
      transportType,
      transportFee,
      userId,
    ],
    (err, result) => {
      if (err) {
        console.error("Error inserting transport request:", err);
        return res.status(500).json({ error: "Database error" });
      }

      res.status(201).json({
        id: result.insertId,
        name,
        cnic,
        designation,
        department,
        email,
        contact,
        route,
        transportType,
        transportFee,
        user_id: userId,
        status: "pending",
        created_at: new Date(),
      });
    }
  );
});

// ✅ Get all requests of logged-in user (My Requests)
router.get("/my-requests", authMiddleware, (req, res) => {
  const userId = req.user.id;

  db.query(
    "SELECT * FROM transport_requests WHERE user_id = ? ORDER BY created_at DESC",
    [userId],
    (err, results) => {
      if (err) {
        console.error("Error fetching user requests:", err);
        return res.status(500).json({ error: "Database error" });
      }
      res.json(results);
    }
  );
});

// ✅ Get transport request by CNIC (User side)
router.get("/cnic/:cnic", (req, res) => {
  const { cnic } = req.params;

  db.query(
    "SELECT * FROM transport_requests WHERE cnic = ? ORDER BY created_at DESC LIMIT 1",
    [cnic],
    (err, results) => {
      if (err) {
        console.error("Error fetching request:", err);
        return res.status(500).json({ error: "Database error" });
      }

      if (results.length === 0) {
        return res.status(404).json({ error: "No request found" });
      }

      res.json(results[0]);
    }
  );
});

// ✅ Get all requests (Admin)
router.get("/", (req, res) => {
  db.query(
    "SELECT * FROM transport_requests ORDER BY created_at DESC",
    (err, results) => {
      if (err) {
        console.error("Error fetching requests:", err);
        return res.status(500).json({ error: "Database error" });
      }
      res.json(results);
    }
  );
});

// ✅ Update status by ID (Admin Approve/Reject)
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.query(
    "UPDATE transport_requests SET status = ? WHERE id = ?",
    [status, id],
    (err, result) => {
      if (err) {
        console.error("Error updating status:", err);
        return res.status(500).json({ error: "Database error" });
      }
      res.json({ success: true, message: "Status updated", status });
    }
  );
});

module.exports = router;
