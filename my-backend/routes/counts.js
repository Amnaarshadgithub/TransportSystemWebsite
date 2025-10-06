const express = require("express");
const db = require("../db"); // Your DB connection
const router = express.Router();

// GET /api/counts
router.get("/", (req, res) => {
  const queries = {
    departments: "SELECT COUNT(*) AS total FROM department",
    employees: "SELECT COUNT(*) AS total FROM employees",
    vehicles: "SELECT COUNT(*) AS total FROM vehicles",
    routes: "SELECT COUNT(*) AS total FROM routes",
    workshops: "SELECT COUNT(*) AS total FROM workshops",
    applications: "SELECT COUNT(*) AS total FROM transport_requests", // Use transport_requests
    reports: "SELECT COUNT(*) AS total FROM transport_requests", // Also use transport_requests
  };

  let results = {};
  let completed = 0;
  let hasError = false;

  Object.keys(queries).forEach((key) => {
    db.query(queries[key], (err, data) => {
      if (hasError) return;

      if (err) {
        // If table doesn't exist, default 0
        results[key] = 0;
        completed++;
        if (completed === Object.keys(queries).length) {
          return res.json(results);
        }
      } else {
        results[key] = data[0] ? data[0].total : 0;
        completed++;
        if (completed === Object.keys(queries).length) {
          res.json(results);
        }
      }
    });
  });
});

module.exports = router;
