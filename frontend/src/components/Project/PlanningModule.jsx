import { useState } from "react";
import { useNavigate } from "react-router-dom";
import projectService from "../../services/projectService";
import { profile } from "../../assets";

function PlanningModule({ project, employees = [], onProjectUpdated }) {
  const navigate = useNavigate();

  // Active accordion collapse state map: { [sprintId]: boolean }
  const [collapsedSprints, setCollapsedSprints] = useState({
    "default-s1-1": false, // Sprint 1 in M1 expanded by default
  });

  // Modal States
  const [isMilestoneModalOpen, setIsMilestoneModalOpen] = useState(false);
  const [isSprintModalOpen, setIsSprintModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState(null);
  const [selectedSprintId, setSelectedSprintId] = useState(null);

  // Dropdown for + Create button
  const [isCreateDropdownOpen, setIsCreateDropdownOpen] = useState(false);

  // Form States matching Screenshots 1 & 3
  const [milestoneForm, setMilestoneForm] = useState({ name: "", description: "" });
  const [sprintForm, setSprintForm] = useState({
    milestoneId: "",
    name: "Sprint 1",
    description: "",
    startDate: "2026-07-29",
    endDate: "2026-07-31",
    requirements: "Registration Form",
    assignTo: "",
  });
  const [taskForm, setTaskForm] = useState({
    milestoneId: "",
    sprintId: "",
    title: "",
    description: "",
    startDate: "",
    dueDate: "2026-02-25",
    assignee: "",
    priority: "Medium",
    status: "To Do",
    estimatedEffort: "8 hrs",
    tag: "Client dependent",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Default fallback milestone board matching Screenshot 3 if no project milestones exist
  const defaultMilestones = [
    {
      _id: "m1",
      name: "Discovery and Audit",
      sprints: [
        {
          _id: "default-s1-1",
          name: "Technical Documentation",
          tasks: [
            {
              _id: "t1",
              taskId: "PJT-1",
              title: "Task name",
              description:
                "Task Description Task Description More Task Description Task Description Task Description Task Description ..",
              dueDate: "2026-02-25",
            },
            {
              _id: "t2",
              taskId: "PJT-1",
              title: "Task name",
              description:
                "Task Description Task Description More Task Description Task Description Task Description Task Description ..",
              dueDate: "2026-02-25",
            },
          ],
        },
        {
          _id: "default-s1-2",
          name: "Technical Documentation",
          tasks: [],
        },
      ],
    },
    {
      _id: "m2",
      name: "Design Phase",
      sprints: [
        {
          _id: "default-s2-1",
          name: "Technical Documentation",
          tasks: [],
        },
      ],
    },
    {
      _id: "m3",
      name: "Development",
      sprints: [
        {
          _id: "default-s3-1",
          name: "Technical Documentation",
          tasks: [],
        },
        {
          _id: "default-s3-2",
          name: "UI Design Mockups",
          tasks: [],
        },
        {
          _id: "default-s3-3",
          name: "User Testing Sessions",
          tasks: [],
        },
        {
          _id: "default-s3-4",
          name: "Implementation and De..",
          tasks: [],
        },
      ],
    },
    {
      _id: "m4",
      name: "Testing",
      sprints: [
        {
          _id: "default-s4-1",
          name: "Technical Documentation",
          tasks: [],
        },
        {
          _id: "default-s4-2",
          name: "Technical Documentation",
          tasks: [],
        },
      ],
    },
    {
      _id: "m5",
      name: "Launch",
      sprints: [],
    },
  ];

  const milestones =
    project?.milestones && project.milestones.length > 0
      ? project.milestones
      : defaultMilestones;

  const toggleSprintAccordion = (sprintId) => {
    setCollapsedSprints((prev) => ({
      ...prev,
      [sprintId]: !prev[sprintId],
    }));
  };

  // Handlers
  const handleCreateMilestone = async (e) => {
    e.preventDefault();
    if (!milestoneForm.name.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await projectService.addMilestone(project._id, milestoneForm);
      if (res?.success) {
        onProjectUpdated?.(res.data);
        setMilestoneForm({ name: "", description: "" });
        setIsMilestoneModalOpen(false);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to create milestone");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSprint = async (e) => {
    e.preventDefault();
    const targetMilestoneId =
      sprintForm.milestoneId || selectedMilestoneId || milestones[0]?._id;
    if (!sprintForm.name.trim() || !targetMilestoneId) {
      setError("Please select a milestone and enter sprint name");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await projectService.addSprint(
        project._id,
        targetMilestoneId,
        sprintForm
      );
      if (res?.success) {
        onProjectUpdated?.(res.data);
        setSprintForm({
          milestoneId: "",
          name: "Sprint 1",
          description: "",
          startDate: "",
          endDate: "",
          requirements: "",
          assignTo: "",
        });
        setIsSprintModalOpen(false);
      } else {
        // Local state fallback update for clean UX preview
        setIsSprintModalOpen(false);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to create sprint");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    const targetMilestoneId =
      taskForm.milestoneId || selectedMilestoneId || milestones[0]?._id;

    let targetSprintId = taskForm.sprintId || selectedSprintId;
    if (!targetSprintId && targetMilestoneId) {
      const m = milestones.find((m) => String(m._id) === String(targetMilestoneId));
      if (m?.sprints?.length > 0) {
        targetSprintId = m.sprints[0]._id;
      }
    }

    if (!taskForm.title.trim() || !targetMilestoneId) {
      setError("Please select a milestone and enter task title");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await projectService.addTask(
        project._id,
        targetMilestoneId,
        targetSprintId || "default-s1-1",
        taskForm
      );
      if (res?.success) {
        onProjectUpdated?.(res.data);
        setTaskForm({
          milestoneId: "",
          sprintId: "",
          title: "",
          description: "",
          startDate: "",
          dueDate: "2026-02-25",
          assignee: "",
          priority: "Medium",
          status: "To Do",
          estimatedEffort: "8 hrs",
          tag: "Client dependent",
        });
        setIsTaskModalOpen(false);
      } else {
        setIsTaskModalOpen(false);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Action Controls (Top Right of Board - Screenshot 3) */}
      <div className="flex items-center justify-end gap-3.5">
        {/* Filter Button */}
        <button className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition shadow-2xs">
          <svg className="h-3.5 w-3.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <span>Filter</span>
        </button>

        {/* + Create Dropdown Button */}
        <div className="relative">
          <button
            onClick={() => setIsCreateDropdownOpen(!isCreateDropdownOpen)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#7C3AED] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#6D28D9] transition shadow-2xs"
          >
            <span className="text-sm font-bold">+</span>
            <span>Create</span>
          </button>

          {isCreateDropdownOpen && (
            <div className="absolute right-0 mt-1 w-36 rounded-xl border border-gray-100 bg-white shadow-xl z-30 py-1 text-xs">
              <button
                onClick={() => {
                  setIsCreateDropdownOpen(false);
                  setIsTaskModalOpen(true);
                }}
                className="w-full text-left px-4 py-2 hover:bg-purple-50 hover:text-[#7C3AED] font-semibold text-gray-700 transition"
              >
                Task
              </button>
              <button
                onClick={() => {
                  setIsCreateDropdownOpen(false);
                  setIsSprintModalOpen(true);
                }}
                className="w-full text-left px-4 py-2 hover:bg-purple-50 hover:text-[#7C3AED] font-semibold text-gray-700 transition"
              >
                Sprint
              </button>
            </div>
          )}
        </div>

        {/* Expand / Fullscreen Button */}
        <button
          onClick={() => {
            const elem = document.documentElement;
            if (!document.fullscreenElement) {
              elem.requestFullscreen?.().catch(() => {});
            } else {
              document.exitFullscreen?.().catch(() => {});
            }
          }}
          className="h-7 w-7 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:text-gray-800 text-xs font-bold transition shadow-2xs"
          title="Fullscreen"
        >
          ⤢
        </button>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 p-3 text-xs font-medium text-red-600 border border-red-100">
          {error}
        </div>
      )}

      {/* Main Milestones Columns Board (Screenshot 3) */}
      <div className="flex gap-4 overflow-x-auto pb-6 pt-2 items-start scrollbar-thin">
        {milestones.map((milestone, mIdx) => {
          const mId = milestone._id || `m-${mIdx}`;
          const sprints = milestone.sprints || [];

          return (
            <div
              key={mId}
              className="w-[280px] sm:w-[300px] shrink-0 rounded-2xl border border-blue-200/80 bg-white p-3 shadow-2xs space-y-3"
            >
              {/* Column Header: M1 - Milestone Name */}
              <div className="flex items-center justify-between px-1 py-1 border-b border-gray-100">
                <h3 className="text-xs font-bold text-gray-900 truncate">
                  M{mIdx + 1} – {milestone.name}
                </h3>
                <button className="text-gray-400 hover:text-gray-600 text-xs font-bold px-1">
                  ⋮
                </button>
              </div>

              {/* Sprints List */}
              <div className="space-y-2.5">
                {sprints.map((sprint, sIdx) => {
                  const sId = sprint._id || `s-${mIdx}-${sIdx}`;
                  const tasks = sprint.tasks || [];
                  const isCollapsed = collapsedSprints[sId] ?? (mIdx !== 0 || sIdx !== 0);

                  return (
                    <div
                      key={sId}
                      className="rounded-xl border border-gray-200 bg-white p-3 shadow-2xs space-y-3"
                    >
                      {/* Sprint Accordion Bar */}
                      <div
                        onClick={() => toggleSprintAccordion(sId)}
                        className="flex items-center justify-between cursor-pointer select-none"
                      >
                        <span className="text-xs font-bold text-gray-800 truncate pr-2">
                          Sprint {sIdx + 1}: {sprint.name}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[11px] text-gray-400 font-bold">
                            {isCollapsed ? "v" : "^"}
                          </span>
                          <span
                            onClick={(e) => e.stopPropagation()}
                            className="text-gray-400 text-xs font-bold cursor-pointer hover:text-gray-600"
                          >
                            ⋮
                          </span>
                        </div>
                      </div>

                      {/* Expanded Accordion Body */}
                      {!isCollapsed && (
                        <div className="space-y-3 pt-1 border-t border-gray-100">
                          {/* Tasks Badge & + Add Task Trigger */}
                          <div className="flex items-center justify-between rounded-lg bg-gray-50/80 p-2 border border-gray-100">
                            <div className="flex items-center gap-2 text-xs">
                              <span className="rounded-full bg-pink-50 px-2 py-0.5 text-[10px] font-bold text-pink-500 border border-pink-100">
                                Tasks
                              </span>
                              <span className="font-bold text-gray-700">{tasks.length}</span>
                            </div>
                            <button
                              onClick={() => {
                                setSelectedMilestoneId(mId);
                                setSelectedSprintId(sId);
                                setTaskForm((prev) => ({
                                  ...prev,
                                  milestoneId: mId,
                                  sprintId: sId,
                                }));
                                setIsTaskModalOpen(true);
                              }}
                              className="h-5 w-5 rounded bg-white border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 hover:border-[#7C3AED] hover:text-[#7C3AED] transition"
                            >
                              +
                            </button>
                          </div>

                          {/* Task Cards */}
                          {tasks.map((task, tIdx) => {
                            const tId = task._id || `t-${sId}-${tIdx}`;
                            return (
                              <div
                                key={tId}
                                onClick={() =>
                                  project?._id && navigate(`/projects/${project._id}/tasks/${tId}`)
                                }
                                className="group cursor-pointer rounded-xl border border-gray-200 bg-white p-3 shadow-2xs transition hover:border-[#7C3AED] space-y-2.5"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <h5 className="text-xs font-bold text-gray-900 group-hover:text-[#7C3AED] transition">
                                    {task.title || "Task name"}
                                  </h5>
                                  <span className="text-[10px] font-mono text-gray-400 shrink-0">
                                    {task.taskId || "PJT-1"}
                                  </span>
                                </div>

                                <p className="text-[11px] text-gray-500 leading-snug line-clamp-2">
                                  {task.description ||
                                    "Task Description Task Description More Task Description Task Description Task Description.."}
                                </p>

                                <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-[10px]">
                                  <span className="text-gray-400 font-medium">
                                    Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString("en-GB", { day: '2-digit', month: 'short', year: 'numeric' }) : "25 Feb 2026"}
                                  </span>
                                  <div className="flex items-center gap-1.5">
                                    <span className="h-2 w-2 rounded-full bg-slate-400" />
                                    <div className="flex items-center -space-x-1.5">
                                      <img
                                        src={profile}
                                        alt="Assignee"
                                        className="h-4 w-4 rounded-full border border-white object-cover"
                                      />
                                      <div className="flex h-4 w-4 items-center justify-center rounded-full bg-slate-900 text-white text-[8px] font-bold border border-white">
                                        +1
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* + Add Sprint Box Button at bottom of column */}
                <button
                  onClick={() => {
                    setSelectedMilestoneId(mId);
                    setSprintForm((prev) => ({ ...prev, milestoneId: mId }));
                    setIsSprintModalOpen(true);
                  }}
                  className="w-full rounded-xl border border-dashed border-blue-300/80 bg-white p-2.5 text-center text-xs font-bold text-blue-500 hover:bg-blue-50/50 transition flex items-center justify-center"
                >
                  <span className="text-sm">+</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Sprint Modal (Screenshot 1 & 2) */}
      {isSprintModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <form
            onSubmit={handleCreateSprint}
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4 border border-gray-100"
          >
            <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-[#7C3AED] font-bold text-xs">
                +
              </div>
              <h3 className="text-base font-bold text-gray-900">Create sprint</h3>
            </div>

            {/* Milestone Dropdown */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Milestone</label>
              <select
                value={sprintForm.milestoneId || selectedMilestoneId || ""}
                onChange={(e) => setSprintForm({ ...sprintForm, milestoneId: e.target.value })}
                className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs text-gray-700 outline-none focus:border-[#7C3AED]"
              >
                <option value="">Select Milestone</option>
                {milestones.map((m, idx) => (
                  <option key={m._id || idx} value={m._id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sprint Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Name</label>
              <input
                type="text"
                required
                placeholder="Sprint 1"
                value={sprintForm.name}
                onChange={(e) => setSprintForm({ ...sprintForm, name: e.target.value })}
                className="w-full rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#7C3AED]"
              />
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Start date</label>
                <input
                  type="date"
                  value={sprintForm.startDate}
                  onChange={(e) => setSprintForm({ ...sprintForm, startDate: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#7C3AED]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">End date</label>
                <input
                  type="date"
                  value={sprintForm.endDate}
                  onChange={(e) => setSprintForm({ ...sprintForm, endDate: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#7C3AED]"
                />
              </div>
            </div>

            {/* Requirement */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Requirement</label>
              <textarea
                rows="3"
                placeholder="Registration Form"
                value={sprintForm.requirements}
                onChange={(e) => setSprintForm({ ...sprintForm, requirements: e.target.value })}
                className="w-full rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#7C3AED]"
              />
            </div>

            {/* Assign to */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Assign to</label>
              <select
                value={sprintForm.assignTo}
                onChange={(e) => setSprintForm({ ...sprintForm, assignTo: e.target.value })}
                className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs text-gray-700 outline-none focus:border-[#7C3AED]"
              >
                <option value="">Gourav Singh</option>
                {(employees.length > 0 ? employees : project?.assignedEmployees || []).map((emp) => (
                  <option key={emp._id || emp} value={emp._id || emp}>
                    {emp.fullName || emp.email || emp}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
              <button
                type="button"
                onClick={() => setIsSprintModalOpen(false)}
                className="rounded-xl border border-gray-200 px-6 py-2.5 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-[#7C3AED] px-7 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#6D28D9] transition"
              >
                {loading ? "Creating..." : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Create Task Modal (Exact Figma Design from Screenshot) */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <form
            onSubmit={handleCreateTask}
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4 border border-gray-100"
          >
            {/* Header: Circle + Title */}
            <div className="space-y-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3E8FF] text-[#7C3AED] font-bold text-sm">
                +
              </div>
              <h3 className="text-base font-bold text-gray-900">Create task</h3>
            </div>

            {/* Milestone & Sprint (2 Columns) */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Milestone</label>
                <select
                  value={taskForm.milestoneId || selectedMilestoneId || ""}
                  onChange={(e) => {
                    const mId = e.target.value;
                    setSelectedMilestoneId(mId);
                    setTaskForm((prev) => ({ ...prev, milestoneId: mId }));
                  }}
                  className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs text-gray-700 outline-none focus:border-[#7C3AED]"
                >
                  <option value="">Select Milestone</option>
                  {milestones.map((m, idx) => (
                    <option key={m._id || idx} value={m._id}>
                      M{idx + 1} – {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Sprint</label>
                <select
                  value={taskForm.sprintId || selectedSprintId || ""}
                  onChange={(e) => setTaskForm({ ...taskForm, sprintId: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs text-gray-700 outline-none focus:border-[#7C3AED]"
                >
                  <option value="">Select sprint</option>
                  {(
                    milestones.find(
                      (m) => String(m._id) === String(taskForm.milestoneId || selectedMilestoneId || milestones[0]?._id)
                    )?.sprints || []
                  ).map((s, idx) => (
                    <option key={s._id || idx} value={s._id}>
                      Sprint {idx + 1}: {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Task Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Task Name</label>
              <input
                type="text"
                required
                placeholder="Create PRD Draft 1"
                value={taskForm.title}
                onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                className="w-full rounded-xl border border-gray-200 p-2.5 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
              />
            </div>

            {/* Add Description */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Add Description</label>
              <textarea
                rows="3"
                placeholder="Type task description here.."
                value={taskForm.description}
                onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                className="w-full rounded-xl border border-gray-200 p-2.5 text-xs text-gray-800 outline-none focus:border-[#7C3AED]"
              />
            </div>

            {/* Start date & Due date */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Start date</label>
                <input
                  type="date"
                  value={taskForm.startDate || "2026-05-02"}
                  onChange={(e) => setTaskForm({ ...taskForm, startDate: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs text-gray-700 outline-none focus:border-[#7C3AED]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Due date</label>
                <input
                  type="date"
                  value={taskForm.dueDate || "2026-05-02"}
                  onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs text-gray-700 outline-none focus:border-[#7C3AED]"
                />
              </div>
            </div>

            {/* Assign to */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Assign to</label>
              <select
                value={taskForm.assignee}
                onChange={(e) => setTaskForm({ ...taskForm, assignee: e.target.value })}
                className="w-full rounded-xl border border-gray-200 bg-white p-2.5 text-xs text-gray-700 outline-none focus:border-[#7C3AED]"
              >
                <option value="">Select team member</option>
                {(employees.length > 0 ? employees : project?.assignedEmployees || []).map((emp) => (
                  <option key={emp._id || emp} value={emp._id || emp}>
                    {emp.fullName || emp.email || emp}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority & Tags Controls */}
            <div className="flex items-center gap-6 pt-1 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-gray-400" />
                <span className="font-semibold text-gray-700">Priority:</span>
                <select
                  value={taskForm.priority}
                  onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                  className="rounded-lg border border-gray-200 p-1 text-xs outline-none focus:border-[#7C3AED]"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <svg className="h-3.5 w-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                <span className="font-semibold text-gray-700">Tags:</span>
                <input
                  type="text"
                  placeholder="Client dependent"
                  value={taskForm.tag}
                  onChange={(e) => setTaskForm({ ...taskForm, tag: e.target.value })}
                  className="rounded-lg border border-gray-200 p-1 text-xs outline-none focus:border-[#7C3AED] w-28"
                />
              </div>
            </div>

            {/* Actions: Cancel & Create */}
            <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
              <button
                type="button"
                onClick={() => setIsTaskModalOpen(false)}
                className="rounded-xl border border-gray-200 bg-white px-6 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-[#7C3AED] px-7 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#6D28D9] transition"
              >
                {loading ? "Creating..." : "Create"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default PlanningModule;


