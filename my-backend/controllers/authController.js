const bcrypt = require("bcryptjs");
const con = require("../db");
const jwt = require("jsonwebtoken");

// ✅ Signup controller
exports.signup = (req, res) => {
  const { fullName, email, password, role, department, confirmPassword } = req.body;

  // Validation
  if (!fullName || !email || !password || !department || !role || !confirmPassword) {
    return res.status(400).json({ message: "All fields required" });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match" });
  }

  // Hash password
  const hashedPassword = bcrypt.hashSync(password, 10);

  // Insert user into DB
  const sql = "INSERT INTO signup (fullName, email, password, department, role) VALUES (?, ?, ?, ?, ?)";

  con.query(sql, [fullName, email, hashedPassword, department, role], (err) => {
    if (err) {
      console.error("DB Error:", err.sqlMessage);
      return res.status(500).json({ message: "Error inserting user", error: err.sqlMessage });
    }
    res.status(201).json({ message: "User registered successfully!" });
  });
};

// ✅ Login Controller
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // db se user fetch karo
    const [users] = await con
      .promise()
      .query("SELECT * FROM signup WHERE email = ? AND role = ?", [
        email,
        role,
      ]);

    if (users.length === 0) {
      return res.status(401).json({ message: "Invalid email or role" });
    }

    const user = users[0];

    // password check karo
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // ✅ token generate karo with user.id
    const token = jwt.sign(
      {
        id: user.id,          // 👉 yahan id include ho rahi
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET
    );

    // ✅ response me bhi user.id bhej do
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error details:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
