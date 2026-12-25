import api from "../api/axios";

// Get Projects
const getProjects = async () => {
  const response = await api.get("/projects");
  return response.data;
};

// Get Project By ID
const getProjectById = async (projectId) => {
  const response = await api.get(`/projects/${projectId}`);
  return response.data;
};

// Create Project
const createProject = async (projectData) => {
  const response = await api.post("/projects", projectData);
  return response.data;
};

// Update Project
const updateProject = async (projectId, projectData) => {
  const response = await api.put(`/projects/${projectId}`, projectData);
  return response.data;
};

// Update Project Progress
const updateProjectProgress = async (projectId, progress) => {
  const response = await api.patch(`/projects/${projectId}/progress`, {
    progress,
  });
  return response.data;
};

// Assign Client to Project
const assignClient = async (projectId, clientId, clientName) => {
  const response = await api.put(`/projects/${projectId}/client`, {
    clientId,
    clientName,
  });
  return response.data;
};

// Assign Team to Project
const assignTeam = async (projectId, assignedEmployees) => {
  const response = await api.put(`/projects/${projectId}/team`, {
    assignedEmployees,
  });
  return response.data;
};

// Add Milestone
const addMilestone = async (projectId, milestoneData) => {
  const response = await api.post(`/projects/${projectId}/milestones`, milestoneData);
  return response.data;
};

// Add Sprint inside Milestone
const addSprint = async (projectId, milestoneId, sprintData) => {
  const response = await api.post(
    `/projects/${projectId}/milestones/${milestoneId}/sprints`,
    sprintData
  );
  return response.data;
};

// Add Task inside Sprint
const addTask = async (projectId, milestoneId, sprintId, taskData) => {
  const response = await api.post(
    `/projects/${projectId}/milestones/${milestoneId}/sprints/${sprintId}/tasks`,
    taskData
  );
  return response.data;
};

// Get Task Overview
const getTaskById = async (projectId, taskId) => {
  const response = await api.get(`/projects/${projectId}/tasks/${taskId}`);
  return response.data;
};

// Update Task
const updateTask = async (projectId, taskId, updateData) => {
  const response = await api.patch(
    `/projects/${projectId}/tasks/${taskId}`,
    updateData
  );
  return response.data;
};

// Get Planning JSON
const getPlanningJson = async () => {
  const response = await api.get("/projects/planning/json");
  return response.data;
};

// Delete Project
const deleteProject = async (projectId) => {
  const response = await api.delete(`/projects/${projectId}`);
  return response.data;
};

const projectService = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  updateProjectProgress,
  assignClient,
  assignTeam,
  addMilestone,
  addSprint,
  addTask,
  getTaskById,
  updateTask,
  getPlanningJson,
  deleteProject,
};

export default projectService;