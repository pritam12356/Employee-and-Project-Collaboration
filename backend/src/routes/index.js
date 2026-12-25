const express = require("express");
const authRoutes = require("../modules/auth/routes/auth.routes");
const employeeRoutes = require("../modules/employee/routes/employee.routes");
const projectRoutes = require("../modules/project/routes/project.routes");
const clientRoutes = require("../modules/client/routes/client.routes");
const verifyToken = require("../middleware/auth.middleware");

const router = express.Router();
// Auth Routes
router.use("/auth", authRoutes);
// Employee Routes
router.use("/employees", employeeRoutes);
// Project Routes
router.use("/projects", projectRoutes);
// Client Routes
router.use("/clients", clientRoutes);
// Current User Profile
router.get("/profile", verifyToken, (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.user,
  });
});
module.exports = router;