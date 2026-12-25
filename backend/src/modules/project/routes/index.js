const express = require("express");

const authRoutes = require("../modules/auth");
const employeeRoutes = require("../modules/employee");
const projectRoutes = require("../modules/project");

const router = express.Router();

// Authentication Routes
router.use("/auth", authRoutes);

// Employee Routes
router.use("/employees", employeeRoutes);

// Project Routes
router.use("/projects", projectRoutes);

// Profile Test Route
const verifyToken = require("../middleware/auth.middleware");

router.get("/profile", verifyToken, (req, res) => {
    res.status(200).json({
        success: true,
        user: req.user,
    });
});


module.exports = router;