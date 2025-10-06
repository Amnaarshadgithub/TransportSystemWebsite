const db = require("../db");

// Get all departments
const getDepartments = (req, res) => {
  db.query("SELECT * FROM department", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// Add new department
const addDepartment = (req, res) => {
  const { department_name, num_employees, phone_no } = req.body;
  const sql =
    "INSERT INTO department (department_name, num_employees, phone_no) VALUES (?, ?, ?)";
  db.query(sql, [department_name, num_employees, phone_no], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Department added", id: result.insertId });
  });
};

// Update department
const updateDepartment = (req, res) => {
  const { id } = req.params;
  const { department_name, num_employees, phone_no } = req.body;
  const sql =
    "UPDATE department SET department_name=?, num_employees=?, phone_no=? WHERE department_id=?";
  db.query(sql, [department_name, num_employees, phone_no, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Department updated" });
  });
};

// Delete department
const deleteDepartment = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM department WHERE department_id=?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Department deleted" });
  });
};

module.exports = {
  getDepartments,
  addDepartment,
  updateDepartment,
  deleteDepartment,
};
