const db = require("../db");

// Add Vehicle
const addVehicle = (req, res) => {
  const { regNumber, vehicleType, status, fees } = req.body;

  if (!regNumber || !vehicleType || !status || !fees) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = "INSERT INTO vehicles (regNumber, vehicleType, status, fees) VALUES (?, ?, ?, ?)";
  db.query(sql, [regNumber, vehicleType, status, fees], (err, result) => {
    if (err) {
      console.error("❌ Error inserting vehicle:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.status(201).json({ 
      id: result.insertId, 
      regNumber, 
      vehicleType, 
      status, 
      fees 
    });
  });
};

// Get Vehicles
const getAllVehicles = (req, res) => {
  const sql = "SELECT * FROM vehicles";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ Error fetching vehicles:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
};

// Delete Vehicle
const deleteVehicle = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM vehicles WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("❌ Error deleting vehicle:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json({ message: "Vehicle deleted successfully" });
  });
};

module.exports = { addVehicle, getAllVehicles, deleteVehicle };
