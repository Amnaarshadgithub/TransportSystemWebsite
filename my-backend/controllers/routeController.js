const db = require("../db");

exports.getRoutes = (req, res) => {
  db.query("SELECT * FROM routes", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.addRoute = (req, res) => {
  const { routeName, startPoint, endPoint, vehicleId } = req.body;

  db.query(
    "INSERT INTO routes (routeName, startPoint, endPoint, vehicleId) VALUES (?, ?, ?, ?)",
    [routeName, startPoint, endPoint, vehicleId],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({
        id: result.insertId,
        routeName,
        startPoint,
        endPoint,
        vehicleId,
      });
    }
  );
};

exports.deleteRoute = (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM routes WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ success: true });
  });
};