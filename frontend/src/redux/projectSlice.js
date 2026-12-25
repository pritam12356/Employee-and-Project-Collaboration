import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  projects: [],
};

const projectSlice = createSlice({
  name: "project",

  initialState,

  reducers: {
    // Set All Projects
    setProjects: (state, action) => {
      state.projects = action.payload;
    },

    // Add Project
    addProject: (state, action) => {
      state.projects.push(action.payload);
    },

    // Update Project
    updateProject: (state, action) => {
      const index = state.projects.findIndex(
        (project) => project._id === action.payload._id
      );

      if (index !== -1) {
        state.projects[index] = action.payload;
      }
    },

    // Delete Project
    deleteProject: (state, action) => {
      state.projects = state.projects.filter(
        (project) => project._id !== action.payload
      );
    },
  },
});

export const {
  setProjects,
  addProject,
  updateProject,
  deleteProject,
} = projectSlice.actions;

export default projectSlice.reducer;