const db = require("../db");

// Get all employees
exports.getEmployees = (req, res) => {
  db.query("SELECT * FROM employees", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// Add new employee
exports.addEmployee = (req, res) => {
  const { employeeCode, fullName, cnicNumber, designation, phoneNumber, department } = req.body;

  db.query(
    "INSERT INTO employees (employeeCode, fullName, cnicNumber, designation, phoneNumber, department) VALUES (?, ?, ?, ?, ?, ?)",
    [employeeCode, fullName, cnicNumber, designation, phoneNumber, department],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({
        id: result.insertId,
        employeeCode,
        fullName,
        cnicNumber,
        designation,
        phoneNumber,
        department
      });
    }
  );
};

// Update employee
exports.updateEmployee = (req, res) => {
  const { id } = req.params;
  const { employeeCode, fullName, cnicNumber, designation, phoneNumber, department } = req.body;

  db.query(
    "UPDATE employees SET employeeCode=?, fullName=?, cnicNumber=?, designation=?, phoneNumber=?, department=? WHERE id=?",
    [employeeCode, fullName, cnicNumber, designation, phoneNumber, department, id],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Employee updated successfully" });
    }
  );
};

// Delete employee
exports.deleteEmployee = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM employees WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Employee deleted successfully" });
  });
};
