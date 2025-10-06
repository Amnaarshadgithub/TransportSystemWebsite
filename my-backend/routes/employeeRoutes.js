const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all employees
router.get("/", (req, res) => {
  db.query("SELECT * FROM employees", (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
});

// Add new employee
router.post("/", (req, res) => {
  const { employeeCode, fullName, cnicNumber, designation, phoneNumber, department } = req.body;

  const sql =
    "INSERT INTO employees (employeeCode, fullName, cnicNumber, designation, phoneNumber, department) VALUES (?, ?, ?, ?, ?, ?)";

  db.query(sql, [employeeCode, fullName, cnicNumber, designation, phoneNumber, department], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({
      id: result.insertId,
      employeeCode,
      fullName,
      cnicNumber,
      designation,
      phoneNumber,
      department,
    });
  });
});

// Update employee
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { employeeCode, fullName, cnicNumber, designation, phoneNumber, department } = req.body;

  const sql =
    "UPDATE employees SET employeeCode=?, fullName=?, cnicNumber=?, designation=?, phoneNumber=?, department=? WHERE id=?";

  db.query(sql, [employeeCode, fullName, cnicNumber, designation, phoneNumber, department, id], (err) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Employee updated successfully", id });
  });
});

// Delete employee
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM employees WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Employee deleted successfully", id });
  });
});

module.exports = router;
