const mongoose = require("mongoose");

// Task Schema
const taskSchema = new mongoose.Schema(
  {
    taskId: {
      type: String,
      default: () => `TSK-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    assignee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Urgent"],
      default: "Medium",
    },
    status: {
      type: String,
      enum: ["To Do", "In Progress", "In Review", "Completed"],
      default: "To Do",
    },
    startDate: {
      type: Date,
      default: null,
    },
    dueDate: {
      type: Date,
      default: null,
    },
    estimatedEffort: {
      type: String,
      default: "0 hrs",
    },
    tags: {
      type: [String],
      default: [],
    },
    comments: [
      {
        text: String,
        author: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    activities: [
      {
        text: String,
        time: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Sprint Schema
const sprintSchema = new mongoose.Schema(
  {
    sprintId: {
      type: String,
      default: () => `SPT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    requirements: {
      type: String,
      default: "",
      trim: true,
    },
    assignTo: {
      type: String,
      default: "",
    },
    startDate: {
      type: Date,
      default: null,
    },
    endDate: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ["Planning", "Active", "Completed"],
      default: "Planning",
    },
    tasks: {
      type: [taskSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Milestone Schema
const milestoneSchema = new mongoose.Schema(
  {
    milestoneId: {
      type: String,
      default: () => `MLS-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    startDate: {
      type: Date,
      default: null,
    },
    targetDate: {
      type: Date,
      default: null,
    },
    sprints: {
      type: [sprintSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Project Schema
const projectSchema = new mongoose.Schema(
  {
    projectName: {
      type: String,
      required: true,
      trim: true,
    },

    projectId: {
      type: String,
      unique: true,
    },

    industry: {
      type: String,
      required: true,
    },

    service: {
      type: String,
      required: true,
    },

    projectType: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    targetDate: {
      type: Date,
      required: true,
    },

    // Client Assignment (Optional / Nullable)
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      default: null,
    },
    clientName: {
      type: String,
      default: "",
    },

    // Project Point Of Contact
    pointOfContact: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // Project Manager
    projectManager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // Employees working on this project
    assignedEmployees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    // Hierarchy: Project -> Milestone -> Sprint -> Task
    milestones: {
      type: [milestoneSchema],
      default: [],
    },

    stage: {
      type: String,
      enum: ["Planning", "Development", "Testing", "Completed"],
      default: "Planning",
    },

    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    status: {
      type: String,
      enum: ["Active", "Completed", "On Hold"],
      default: "Active",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    // Admin who created project
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

const Project = mongoose.model("Project", projectSchema);

module.exports = Project;