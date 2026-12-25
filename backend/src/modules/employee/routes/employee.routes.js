const express = require("express");

const verifyToken = require("../../../middleware/auth.middleware");
const authorize = require("../../../middleware/authorize.middleware");

const {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require("../controller/employee.controller");

const router = express.Router();



router.get("/:id", verifyToken, authorize("admin"), getEmployeeById);
router.get("/", verifyToken, authorize("admin"), getAllEmployees);
router.delete("/:id", verifyToken, authorize("admin"), deleteEmployee);
router.post("/", verifyToken, authorize("admin"), createEmployee);


router.put("/:id", verifyToken, authorize("admin"), updateEmployee);



module.exports = router;
