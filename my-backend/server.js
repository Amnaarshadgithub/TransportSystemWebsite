const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Routes import
const departmentRoutes = require("./routes/departmentRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const routeRoutes = require("./routes/routeRoutes");
const transportRoutes = require("./routes/transportRoutes");
const authRoutes = require("./routes/authRoutes");
const workshopRoutes = require("./routes/workshopRoutes"); // 👈 FIXED
const reportRoutes = require("./routes/reportRoutes");
const countsRoutes = require("./routes/counts");
const userRoute = require("./routes/user");

// ✅ API Endpoints
app.use("/api/departments", departmentRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/routes", routeRoutes);
app.use("/api/transport-requests", transportRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/workshops", workshopRoutes); // 👈 FIXED
app.use("/api/reports", reportRoutes);
app.use("/api/counts", countsRoutes);
app.use("/api/user", userRoute);

// ✅ Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
