const express = require("express");
const verifyToken = require("../../../middleware/auth.middleware");
const {
  createProject,
  getAllProjects,
  getProjectById,
  assignClient,
  assignTeam,
  addMilestone,
  addSprint,
  addTask,
  getTaskById,
  updateTask,
  getPlanningJsonData,
  updateProject,
  updateProjectProgress,
  deleteProject,
} = require("../controller/project.controller");

const router = express.Router();

router.use(verifyToken);

// JSON planning endpoint
router.get("/planning/json", getPlanningJsonData);

router.post("/", createProject);
router.get("/", getAllProjects);
router.get("/:id", getProjectById);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);
router.patch("/:id/progress", updateProjectProgress);

// Enhancements for Assignment PDF
router.put("/:id/client", assignClient);
router.put("/:id/team", assignTeam);

// Hierarchy planning endpoints
router.post("/:id/milestones", addMilestone);
router.post("/:id/milestones/:milestoneId/sprints", addSprint);
router.post("/:id/milestones/:milestoneId/sprints/:sprintId/tasks", addTask);

// Task Overview & update
router.get("/:id/tasks/:taskId", getTaskById);
router.patch("/:id/tasks/:taskId", updateTask);

module.exports = router;