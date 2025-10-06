// routes/reportRoutes.js
const express = require("express");
const db = require("../db.js");

const router = express.Router();

// ✅ Get all unique users from `name` column
router.get("/users", (req, res) => {
  const q = "SELECT DISTINCT name FROM transport_requests";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json({ error: err });
    res.json(data); // [{ name: "Ahmed Ali" }, { name: "Sara Ahmed" }]
  });
});

// ✅ Get report for a single user
router.get("/report/:name", (req, res) => {
  const { name } = req.params;
  const q = "SELECT * FROM transport_requests WHERE name = ?";
  db.query(q, [name], (err, data) => {
    if (err) return res.status(500).json({ error: err });
    if (data.length === 0) {
      return res.status(404).json({ error: "No record found" });
    }
    res.json(data[0]); // sirf pehli matching record bhej do
  });
});

// ✅ Get all departments
router.get("/departments", (req, res) => {
  const q = "SELECT department_id, department_name FROM department";
  db.query(q, (err, data) => {
    if (err) return res.status(500).json({ error: err });
    res.json(data);
  });
});

// ✅ Get selected department report (department info + employees)
// ✅ Get selected department report (department info + employees)
// ✅ Get selected department report (department info + employees)
router.get("/department/:id", (req, res) => {
  const deptId = req.params.id;

  // Step 1: department info nikaalo
  const q1 = "SELECT * FROM department WHERE department_id = ?";
  
  db.query(q1, [deptId], (err, deptData) => {
    if (err) return res.status(500).json({ error: err });
    if (deptData.length === 0) return res.status(404).json({ message: "Department not found" });

    const deptName = deptData[0].department_name; // yahan se department_name nikala

    // Step 2: employees filter by department_name
    const q2 = "SELECT fullName FROM employees WHERE department = ?";
    db.query(q2, [deptName], (err, employees) => {
      if (err) return res.status(500).json({ error: err });

      res.json({
        department_id: deptData[0].department_id,
        department_name: deptData[0].department_name,
        phone_no: deptData[0].phone_no,
        total_employees: deptData[0].num_employees,
        employees: employees.map((e) => e.fullName), // sirf naam ki list
      });
    });
  });
});


module.exports = router;
