// routes/user.js
const express = require("express");
const router = express.Router();
const db = require("../db"); // MySQL connection

// Get current user details
router.get("/:id", (req, res) => {
  const userId = req.params.id; // frontend se user id send karenge
  const query = "SELECT fullName, role FROM signup WHERE id = ?";

  db.query(query, [userId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) return res.status(404).json({ error: "User not found" });
    
    res.json(result[0]);
  });
});

module.exports = router;
