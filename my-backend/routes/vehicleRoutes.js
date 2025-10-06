const express = require("express");
const router = express.Router();
const { addVehicle, getAllVehicles, deleteVehicle } = require("../controllers/vehicleController");
const db = require("../db");

// Existing
router.post("/", addVehicle);
router.get("/", getAllVehicles);
router.delete("/:id", deleteVehicle);

// ✅ New Active Vehicles API
router.get("/active", (req, res) => {
  const sql = "SELECT DISTINCT vehicleType, fees FROM vehicles WHERE status='Active'";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching vehicles:", err);
      res.status(500).send("Error fetching vehicles");
    } else {
      res.json(result);
    }
  });
});

module.exports = router;
