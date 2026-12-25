const {
  createProject,
  getAllProjects,
  getEmployeeProjects,
  getProjectById,
  updateProject,
  updateProjectProgress,
  deleteProject,
} = require("../repository/project.repository");

const {
  getPlanningJson,
  syncProjectPlanning,
} = require("../../../utils/planningJsonStorage");

// Helper: Check Project Assignment
const isUserAssignedToProject = (project, userId) => {
  if (!project?.assignedEmployees || !userId) {
    return false;
  }

  return project.assignedEmployees.some((employee) => {
    const employeeId = employee?._id
      ? employee._id.toString()
      : employee?.toString();

    return employeeId === userId.toString();
  });
};

// Create Project Service
const createProjectService = async (projectData, userId) => {
  const projectId = `PRJ${Date.now()}`;

  const assignedEmployees = [
    ...new Set(
      [
        projectData.projectManager,
        projectData.pointOfContact,
        ...(projectData.assignedEmployees || []),
      ].filter(Boolean)
    ),
  ];

  const newProject = {
    ...projectData,
    projectId,
    createdBy: userId,
    assignedEmployees,
  };

  const project = await createProject(newProject);
  syncProjectPlanning(project);

  return {
    success: true,
    statusCode: 201,
    message: "Project Created Successfully",
    data: project,
  };
};

// Get Projects - Role Based
const getAllProjectsService = async (user) => {
  let projects = [];

  if (user.role === "admin") {
    projects = await getAllProjects();
  } else {
    projects = await getEmployeeProjects(user.id);
  }

  return {
    success: true,
    statusCode: 200,
    count: projects.length,
    data: projects,
  };
};

// Get Project By ID
const getProjectByIdService = async (id, user) => {
  const project = await getProjectById(id);

  if (!project || !project.isActive) {
    return {
      success: false,
      statusCode: 404,
      message: "Project not found",
    };
  }

  if (
    user.role === "employee" &&
    !isUserAssignedToProject(project, user.id)
  ) {
    return {
      success: false,
      statusCode: 403,
      message: "You are not authorized to access this project",
    };
  }

  syncProjectPlanning(project);

  return {
    success: true,
    statusCode: 200,
    data: project,
  };
};

// Assign Client to Project
const assignClientToProjectService = async (projectId, clientId, clientName) => {
  const project = await getProjectById(projectId);
  if (!project || !project.isActive) {
    return { success: false, statusCode: 404, message: "Project not found" };
  }

  project.client = clientId || null;
  project.clientName = clientName || "";
  await project.save();

  const updatedProject = await getProjectById(projectId);
  syncProjectPlanning(updatedProject);

  return {
    success: true,
    statusCode: 200,
    message: "Client assigned successfully",
    data: updatedProject,
  };
};

// Assign Team to Project
const assignTeamToProjectService = async (projectId, assignedEmployees) => {
  const project = await getProjectById(projectId);
  if (!project || !project.isActive) {
    return { success: false, statusCode: 404, message: "Project not found" };
  }

  project.assignedEmployees = assignedEmployees || [];
  await project.save();

  const updatedProject = await getProjectById(projectId);
  syncProjectPlanning(updatedProject);

  return {
    success: true,
    statusCode: 200,
    message: "Team assigned successfully",
    data: updatedProject,
  };
};

// Planning: Add Milestone
const addMilestoneService = async (projectId, milestoneData) => {
  const project = await getProjectById(projectId);
  if (!project || !project.isActive) {
    return { success: false, statusCode: 404, message: "Project not found" };
  }

  const newMilestone = {
    milestoneId: `MLS-${Date.now()}`,
    name: milestoneData.name,
    description: milestoneData.description || "",
    startDate: milestoneData.startDate || null,
    targetDate: milestoneData.targetDate || milestoneData.endDate || null,
    sprints: [],
  };

  project.milestones.push(newMilestone);
  await project.save();

  const updatedProject = await getProjectById(projectId);
  syncProjectPlanning(updatedProject);

  return {
    success: true,
    statusCode: 201,
    message: "Milestone created successfully",
    data: updatedProject,
  };
};

// Planning: Add Sprint to Milestone
const addSprintService = async (projectId, milestoneId, sprintData) => {
  const project = await getProjectById(projectId);
  if (!project || !project.isActive) {
    return { success: false, statusCode: 404, message: "Project not found" };
  }

  // 1. Find target milestone
  let milestone = null;
  if (milestoneId) {
    try {
      milestone = project.milestones.id(milestoneId);
    } catch (e) {
      milestone = null;
    }
  }

  if (!milestone) {
    milestone = project.milestones.find(
      (m) => m.milestoneId === milestoneId || String(m._id) === milestoneId || m.name === milestoneId
    );
  }

  // Fallback to first milestone if available, or create initial milestone
  if (!milestone) {
    if (project.milestones && project.milestones.length > 0) {
      milestone = project.milestones[0];
    } else {
      milestone = {
        milestoneId: `MLS-${Date.now()}`,
        name: "Discovery and Audit",
        description: "Initial Project Milestone",
        sprints: [],
      };
      project.milestones.push(milestone);
      milestone = project.milestones[project.milestones.length - 1];
    }
  }

  const newSprint = {
    sprintId: `SPT-${Date.now()}`,
    name: sprintData.name || "Sprint 1",
    description: sprintData.description || "",
    requirements: sprintData.requirements || "",
    assignTo: sprintData.assignTo || "",
    startDate: sprintData.startDate || null,
    endDate: sprintData.endDate || null,
    status: sprintData.status || "Planning",
    tasks: [],
  };

  milestone.sprints.push(newSprint);
  await project.save();

  const updatedProject = await getProjectById(projectId);
  syncProjectPlanning(updatedProject);

  return {
    success: true,
    statusCode: 201,
    message: "Sprint created successfully",
    data: updatedProject,
  };
};

// Planning: Add Task to Sprint
const addTaskService = async (projectId, milestoneId, sprintId, taskData) => {
  const project = await getProjectById(projectId);
  if (!project || !project.isActive) {
    return { success: false, statusCode: 404, message: "Project not found" };
  }

  // 1. Find or resolve milestone
  let milestone = null;
  if (milestoneId) {
    try {
      milestone = project.milestones.id(milestoneId);
    } catch (e) {
      milestone = null;
    }
  }

  if (!milestone) {
    milestone = project.milestones.find(
      (m) => m.milestoneId === milestoneId || String(m._id) === milestoneId || m.name === milestoneId
    );
  }

  if (!milestone) {
    if (project.milestones && project.milestones.length > 0) {
      milestone = project.milestones[0];
    } else {
      milestone = {
        milestoneId: `MLS-${Date.now()}`,
        name: "Discovery and Audit",
        description: "Initial Project Milestone",
        sprints: [],
      };
      project.milestones.push(milestone);
      milestone = project.milestones[project.milestones.length - 1];
    }
  }

  // 2. Find or resolve sprint
  let sprint = null;
  if (sprintId) {
    try {
      sprint = milestone.sprints.id(sprintId);
    } catch (e) {
      sprint = null;
    }
  }

  if (!sprint) {
    sprint = milestone.sprints.find(
      (s) => s.sprintId === sprintId || String(s._id) === sprintId || s.name === sprintId
    );
  }

  if (!sprint) {
    if (milestone.sprints && milestone.sprints.length > 0) {
      sprint = milestone.sprints[0];
    } else {
      sprint = {
        sprintId: `SPT-${Date.now()}`,
        name: "Sprint 1",
        description: "",
        requirements: "",
        status: "Planning",
        tasks: [],
      };
      milestone.sprints.push(sprint);
      sprint = milestone.sprints[milestone.sprints.length - 1];
    }
  }

  // 3. Create task
  const newTask = {
    taskId: `TSK-${Date.now()}`,
    title: taskData.title || taskData.name || "New Task",
    description: taskData.description || "",
    assignee: taskData.assignee || taskData.assignTo || null,
    priority: taskData.priority || "Medium",
    status: taskData.status || "To Do",
    startDate: taskData.startDate || null,
    dueDate: taskData.dueDate || null,
    estimatedEffort: taskData.estimatedEffort || "8 hrs",
    tags: taskData.tags || (taskData.tag ? [taskData.tag] : []),
    comments: [],
    activities: [
      { text: "Task created", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ],
  };

  sprint.tasks.push(newTask);
  await project.save();

  const updatedProject = await getProjectById(projectId);
  syncProjectPlanning(updatedProject);

  return {
    success: true,
    statusCode: 201,
    message: "Task created successfully",
    data: updatedProject,
  };
};

// Fetch Task Overview Details
const getTaskByIdService = async (projectId, taskId) => {
  const project = await getProjectById(projectId);
  if (!project || !project.isActive) {
    return { success: false, statusCode: 404, message: "Project not found" };
  }

  let foundTask = null;
  let parentSprint = null;
  let parentMilestone = null;

  for (const m of project.milestones) {
    for (const s of m.sprints) {
      for (const t of s.tasks) {
        if (String(t._id) === taskId || t.taskId === taskId) {
          foundTask = t;
          parentSprint = s;
          parentMilestone = m;
          break;
        }
      }
    }
  }

  if (!foundTask) {
    return { success: false, statusCode: 404, message: "Task not found" };
  }

  return {
    success: true,
    statusCode: 200,
    data: {
      task: foundTask,
      sprint: { _id: parentSprint._id, name: parentSprint.name },
      milestone: { _id: parentMilestone._id, name: parentMilestone.name },
      project: { _id: project._id, projectName: project.projectName },
    },
  };
};

// Update Task Details (status, assignee, etc.)
const updateTaskService = async (projectId, taskId, updateData) => {
  const project = await getProjectById(projectId);
  if (!project || !project.isActive) {
    return { success: false, statusCode: 404, message: "Project not found" };
  }

  let foundTask = null;
  for (const m of project.milestones) {
    for (const s of m.sprints) {
      for (const t of s.tasks) {
        if (String(t._id) === taskId || t.taskId === taskId) {
          foundTask = t;
          if (updateData.title !== undefined) t.title = updateData.title;
          if (updateData.description !== undefined) t.description = updateData.description;
          if (updateData.assignee !== undefined) t.assignee = updateData.assignee || null;
          if (updateData.priority !== undefined) t.priority = updateData.priority;
          if (updateData.status !== undefined) t.status = updateData.status;
          if (updateData.startDate !== undefined) t.startDate = updateData.startDate;
          if (updateData.dueDate !== undefined) t.dueDate = updateData.dueDate;
          if (updateData.estimatedEffort !== undefined) t.estimatedEffort = updateData.estimatedEffort;
          if (updateData.tags !== undefined) t.tags = updateData.tags;
          if (updateData.commentToAdd) {
            t.comments.push({ text: updateData.commentToAdd.text, author: updateData.commentToAdd.author || "User", createdAt: new Date() });
          }
          break;
        }
      }
    }
  }

  if (!foundTask) {
    return { success: false, statusCode: 404, message: "Task not found" };
  }

  await project.save();

  const updatedProject = await getProjectById(projectId);
  syncProjectPlanning(updatedProject);

  return {
    success: true,
    statusCode: 200,
    message: "Task updated successfully",
    data: updatedProject,
  };
};

// Update Project
const updateProjectService = async (id, projectData) => {
  const project = await updateProject(id, projectData);
  if (!project) {
    return { success: false, statusCode: 404, message: "Project not found" };
  }
  syncProjectPlanning(project);
  return {
    success: true,
    statusCode: 200,
    message: "Project Updated Successfully",
    data: project,
  };
};

// Update Project Progress
const updateProjectProgressService = async (id, progress, user) => {
  if (typeof progress !== "number" || progress < 0 || progress > 100) {
    return {
      success: false,
      statusCode: 400,
      message: "Progress must be a number between 0 and 100",
    };
  }

  const existingProject = await getProjectById(id);
  if (!existingProject || !existingProject.isActive) {
    return { success: false, statusCode: 404, message: "Project not found" };
  }

  if (user.role === "employee" && !isUserAssignedToProject(existingProject, user.id)) {
    return {
      success: false,
      statusCode: 403,
      message: "You are not authorized to update this project progress",
    };
  }

  const project = await updateProjectProgress(id, progress);
  syncProjectPlanning(project);
  return {
    success: true,
    statusCode: 200,
    message: "Project Progress Updated Successfully",
    data: project,
  };
};

// Delete Project
const deleteProjectService = async (id) => {
  const project = await deleteProject(id);
  if (!project) {
    return { success: false, statusCode: 404, message: "Project not found" };
  }
  return {
    success: true,
    statusCode: 200,
    message: "Project Deleted Successfully",
  };
};

module.exports = {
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
};