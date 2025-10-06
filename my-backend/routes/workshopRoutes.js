const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Get all workshops
router.get("/", (req, res) => {
  db.query("SELECT * FROM workshops", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// ✅ Add new workshop
router.post("/", (req, res) => {
  const { VehicleNo, WorkshopName, DateSent, IssueRepair, ContactNo } = req.body;
  const sql = `INSERT INTO workshops (VehicleNo, WorkshopName, DateSent, IssueRepair, ContactNo) VALUES (?,?,?,?,?)`;
  db.query(sql, [VehicleNo, WorkshopName, DateSent, IssueRepair, ContactNo], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Workshop added successfully", id: result.insertId });
  });
});

// ✅ Update workshop
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { VehicleNo, WorkshopName, DateSent, IssueRepair, ContactNo } = req.body;
  const sql = `UPDATE workshops 
               SET VehicleNo = ?, WorkshopName = ?, DateSent = ?, IssueRepair = ?, ContactNo = ? 
               WHERE WorkshopID = ?`;
  db.query(sql, [VehicleNo, WorkshopName, DateSent, IssueRepair, ContactNo, id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Workshop not found" });
    }
    res.json({ message: "Workshop updated successfully" });
  });
});

// ✅ Delete workshop
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const sql = `DELETE FROM workshops WHERE WorkshopID = ?`;
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Workshop not found" });
    }
    res.json({ message: "Workshop deleted successfully" });
  });
});

module.exports = router;
