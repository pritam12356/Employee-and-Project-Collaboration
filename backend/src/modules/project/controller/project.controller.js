const {
  createProjectService,
  getAllProjectsService,
  getProjectByIdService,
  assignClientToProjectService,
  assignTeamToProjectService,
  addMilestoneService,
  addSprintService,
  addTaskService,
  getTaskByIdService,
  updateTaskService,
  updateProjectService,
  updateProjectProgressService,
  deleteProjectService,
} = require("../service/project.service");

const { getPlanningJson } = require("../../../utils/planningJsonStorage");

// Create Project Controller
const createProject = async (req, res) => {
  try {
    const result = await createProjectService(req.body, req.user.id);
    return res.status(201).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Projects Controller
const getAllProjects = async (req, res) => {
  try {
    const result = await getAllProjectsService(req.user);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get Project By ID Controller
const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await getProjectByIdService(id, req.user);
    if (!result.success) {
      return res.status(result.statusCode || 400).json(result);
    }
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Assign Client Controller
const assignClient = async (req, res) => {
  try {
    const { id } = req.params;
    const { clientId, clientName } = req.body;
    const result = await assignClientToProjectService(id, clientId, clientName);
    return res.status(result.statusCode || 200).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Assign Team Controller
const assignTeam = async (req, res) => {
  try {
    const { id } = req.params;
    const { assignedEmployees } = req.body;
    const result = await assignTeamToProjectService(id, assignedEmployees);
    return res.status(result.statusCode || 200).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Add Milestone Controller
const addMilestone = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await addMilestoneService(id, req.body);
    return res.status(result.statusCode || 201).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Add Sprint Controller
const addSprint = async (req, res) => {
  try {
    const { id, milestoneId } = req.params;
    const result = await addSprintService(id, milestoneId, req.body);
    return res.status(result.statusCode || 201).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Add Task Controller
const addTask = async (req, res) => {
  try {
    const { id, milestoneId, sprintId } = req.params;
    const result = await addTaskService(id, milestoneId, sprintId, req.body);
    return res.status(result.statusCode || 201).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Get Task Overview Details Controller
const getTaskById = async (req, res) => {
  try {
    const { id, taskId } = req.params;
    const result = await getTaskByIdService(id, taskId);
    return res.status(result.statusCode || 200).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Update Task Controller
const updateTask = async (req, res) => {
  try {
    const { id, taskId } = req.params;
    const result = await updateTaskService(id, taskId, req.body);
    return res.status(result.statusCode || 200).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Fetch Planning JSON file data directly
const getPlanningJsonData = async (req, res) => {
  try {
    const data = getPlanningJson();
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Update Project Controller
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await updateProjectService(id, req.body);
    if (!result.success) {
      return res.status(404).json(result);
    }
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Update Project Progress Controller
const updateProjectProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const { progress } = req.body;
    const result = await updateProjectProgressService(id, progress, req.user);
    if (!result.success) {
      return res.status(result.statusCode || 400).json(result);
    }
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Project Controller
const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteProjectService(id);
    if (!result.success) {
      return res.status(404).json(result);
    }
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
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
};