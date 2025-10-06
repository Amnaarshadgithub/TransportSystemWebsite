const express = require("express");
const router = express.Router();
const db = require("../db");

// =======================
// GET all routes
// =======================
router.get("/", (req, res) => {
  db.query("SELECT * FROM routes", (err, results) => {
    if (err) {
      console.error("❌ Error fetching routes:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

// =======================
// GET vehicles for a route
// =======================
router.get("/:routeId/vehicles", (req, res) => {
  const { routeId } = req.params;

  // 👇 Use "fees" (your DB column)
  const sql = "SELECT id, vehicleType, fees FROM vehicles WHERE routeId = ?";

  db.query(sql, [routeId], (err, results) => {
    if (err) {
      console.error("❌ Error fetching vehicles:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

// =======================
// POST new route
// =======================
router.post("/", (req, res) => {
  const { routeName, startPoint, endPoint, vehicleId } = req.body;

  if (!routeName || !startPoint || !endPoint || !vehicleId) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const sql = `
    INSERT INTO routes (routeName, startPoint, endPoint, vehicleId)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [routeName, startPoint, endPoint, vehicleId], (err, result) => {
    if (err) {
      console.error("❌ Error inserting route:", err);
      return res.status(500).json({ error: "Database error" });
    }

    res.json({
      id: result.insertId,
      routeName,
      startPoint,
      endPoint,
      vehicleId,
    });
  });
});

module.exports = router;
