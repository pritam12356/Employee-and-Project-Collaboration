const Project = require("../model/project.model");

// Create Project
const createProject = async (projectData) => {
  return await Project.create(projectData);
};

// Populate Query helper
const populateProject = (query) => {
  return query
    .populate("client", "name companyName email phone")
    .populate("projectManager", "fullName email avatar role")
    .populate("pointOfContact", "fullName email avatar role")
    .populate("assignedEmployees", "fullName email avatar role designation")
    .populate("milestones.sprints.tasks.assignee", "fullName email avatar role designation");
};

// Admin will get All Projects
const getAllProjects = async () => {
  return await populateProject(Project.find({ isActive: true }).sort({ createdAt: -1 }));
};

// Employee -> Assigned Projects
const getEmployeeProjects = async (userId) => {
  return await populateProject(
    Project.find({
      isActive: true,
      assignedEmployees: userId,
    }).sort({ createdAt: -1 })
  );
};

// Get Project By ID
const getProjectById = async (id) => {
  return await populateProject(Project.findById(id));
};

// Update Project
const updateProject = async (id, projectData) => {
  return await populateProject(
    Project.findByIdAndUpdate(id, projectData, {
      new: true,
      runValidators: true,
    })
  );
};

// Delete
const deleteProject = async (id) => {
  return await Project.findByIdAndUpdate(
    id,
    { isActive: false },
    { new: true }
  );
};

// Update Project Progress
const updateProjectProgress = async (id, progress) => {
  return await populateProject(
    Project.findByIdAndUpdate(
      id,
      { progress },
      { new: true, runValidators: true }
    )
  );
};

module.exports = {
  createProject,
  getAllProjects,
  getEmployeeProjects,
  getProjectById,
  updateProject,
  updateProjectProgress,
  deleteProject,
};