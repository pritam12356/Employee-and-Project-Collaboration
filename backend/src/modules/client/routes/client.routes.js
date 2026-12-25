const express = require("express");
const verifyToken = require("../../../middleware/auth.middleware");
const {
  createClient,
  getAllClients,
  getClientById,
} = require("../controller/client.controller");

const router = express.Router();

router.use(verifyToken);

router.post("/", createClient);
router.get("/", getAllClients);
router.get("/:id", getClientById);

module.exports = router;
