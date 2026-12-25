import { useDispatch, useSelector } from "react-redux";

import projectService from "../services/projectService";

import {
  setProjects,
  addProject,
  updateProject as updateProjectState,
  deleteProject as deleteProjectState,
} from "../redux/projectSlice";

function useProjects() {
  const dispatch = useDispatch();

  const projects = useSelector(
  (state) => state.project.projects
);

  // Fetch Project
  const fetchProjects = async () => {
    const response = await projectService.getProjects();

    if (response.success) {
      dispatch(setProjects(response.data));
    }

    return response;
  };

  // Create Project
  const createNewProject = async (projectData) => {
    const response = await projectService.createProject(
      projectData
    );

    if (response.success) {
      dispatch(addProject(response.data));
    }

    return response;
  };

  // Get Project By ID
  const fetchProjectById = async (projectId) => {
    const response = await projectService.getProjectById(
      projectId
    );

    return response;
  };

  // Update Project
  const updateExistingProject = async (
    projectId,
    projectData
  ) => {
    const response = await projectService.updateProject(
      projectId,
      projectData
    );

    if (response.success) {
      dispatch(updateProjectState(response.data));
    }

    return response;
  };

  // Update Project Progress
  const updateProgress = async (
    projectId,
    progress
  ) => {
    const response =
      await projectService.updateProjectProgress(
        projectId,
        progress
      );

    if (response.success) {
      dispatch(updateProjectState(response.data));
    }

    return response;
  };

  // Delete Project
  const removeProject = async (projectId) => {
    const response = await projectService.deleteProject(
      projectId
    );

    if (response.success) {
      dispatch(deleteProjectState(projectId));
    }

    return response;
  };

  return {
    projects,
    fetchProjects,
    createNewProject,
    fetchProjectById,
    updateExistingProject,
    updateProgress,
    removeProject,
  };
}

export default useProjects;