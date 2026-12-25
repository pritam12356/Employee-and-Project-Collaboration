const express = require("express");

const { login } = require("../controller/auth.controller");
const { refreshToken } = require("../controller/refresh.controller");
const { logout } = require("../controller/logout.controller");

const verifyToken = require("../../../middleware/auth.middleware");

const router = express.Router();

// Login
router.post("/login", login);

// Refresh Access Token
router.post("/refresh", refreshToken);

// Logout
router.post("/logout", verifyToken, logout);

module.exports = router;