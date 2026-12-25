const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "../data");
const jsonFilePath = path.join(dataDir, "planning.json");

const ensureDataDir = () => {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(jsonFilePath)) {
    fs.writeFileSync(jsonFilePath, JSON.stringify({ projects: [] }, null, 2), "utf8");
  }
};

const getPlanningJson = () => {
  try {
    ensureDataDir();
    const fileData = fs.readFileSync(jsonFilePath, "utf8");
    return JSON.parse(fileData);
  } catch (error) {
    console.error("Error reading planning.json:", error);
    return { projects: [] };
  }
};

const savePlanningJson = (planningData) => {
  try {
    ensureDataDir();
    fs.writeFileSync(jsonFilePath, JSON.stringify(planningData, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error("Error writing planning.json:", error);
    return false;
  }
};

const syncProjectPlanning = (project) => {
  try {
    const data = getPlanningJson();
    const existingIndex = data.projects.findIndex(
      (p) => String(p._id) === String(project._id) || p.projectId === project.projectId
    );

    const projectPlanning = {
      _id: project._id,
      projectId: project.projectId,
      projectName: project.projectName,
      client: project.client || project.clientName || null,
      assignedEmployees: project.assignedEmployees || [],
      milestones: project.milestones || [],
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex >= 0) {
      data.projects[existingIndex] = projectPlanning;
    } else {
      data.projects.push(projectPlanning);
    }

    savePlanningJson(data);
  } catch (err) {
    console.error("Failed to sync project planning to JSON:", err);
  }
};

module.exports = {
  getPlanningJson,
  savePlanningJson,
  syncProjectPlanning,
};
