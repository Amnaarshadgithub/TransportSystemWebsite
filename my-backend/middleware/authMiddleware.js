const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  try {
    // 🔑 Authorization header check karo
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).json({ error: "No token provided" });
    }

    // 🔑 Token split karo "Bearer token"
    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ error: "Invalid token format" });
    }

    // 🔑 Token verify karo
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // decoded me user info hoti hai (id, email, role)
    req.user = decoded;

    next(); // ✅ next route pe jao
  } catch (err) {
    console.error("Auth Error:", err.message);
    return res.status(403).json({ error: "Invalid token" });
  }
}

module.exports = authMiddleware;
