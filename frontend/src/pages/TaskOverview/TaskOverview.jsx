import { useEffect, useState } from "react";
import { useParams as useReactParams, useNavigate as useReactNavigate } from "react-router-dom";
import projectService from "../../services/projectService";

function TaskOverview() {
  const { projectId, taskId } = useReactParams();
  const navigate = useReactNavigate();

  const [taskData, setTaskData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("Approval pending");
  const [priority, setPriority] = useState("High");
  const [activeTab, setActiveTab] = useState("overview");
  const [updating, setUpdating] = useState(false);

  // Tags & Comments state
  const [tags, setTags] = useState(["Client dependent"]);
  const [newTagInput, setNewTagInput] = useState("");
  const [isAddingTag, setIsAddingTag] = useState(false);

  const [comments, setComments] = useState([]);
  const [commentInput, setCommentInput] = useState("");

  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [descriptionInput, setDescriptionInput] = useState("");

  useEffect(() => {
    const fetchTask = async () => {
      setLoading(true);
      try {
        const res = await projectService.getTaskById(projectId, taskId);
        if (res?.success && res.data) {
          setTaskData(res.data);
          setStatus(res.data.task?.status || "Approval pending");
          setPriority(res.data.task?.priority || "High");
          if (res.data.task?.tags?.length > 0) {
            setTags(res.data.task.tags);
          }
          if (res.data.task?.comments) {
            setComments(res.data.task.comments);
          }
          setDescriptionInput(res.data.task?.description || "Prepare the first draft of the Product Requirements Document (PRD) based on the approved business requirements and discovery discussions.");
        }
      } catch (err) {
        console.error("Fetch Task Error:", err);
        setError(err.response?.data?.message || "Failed to load task details");
      } finally {
        setLoading(false);
      }
    };
    fetchTask();
  }, [projectId, taskId]);

  const handleStatusChange = async (newStatus) => {
    setStatus(newStatus);
    setUpdating(true);
    try {
      await projectService.updateTask(projectId, taskId, { status: newStatus });
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  const handlePriorityChange = async (newPriority) => {
    setPriority(newPriority);
    setUpdating(true);
    try {
      await projectService.updateTask(projectId, taskId, { priority: newPriority });
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(false);
    }
  };

  const handleAddTag = async () => {
    if (!newTagInput.trim()) return;
    const updatedTags = [...tags, newTagInput.trim()];
    setTags(updatedTags);
    setNewTagInput("");
    setIsAddingTag(false);
    try {
      await projectService.updateTask(projectId, taskId, { tags: updatedTags });
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveTag = async (tagToRemove) => {
    const updatedTags = tags.filter((t) => t !== tagToRemove);
    setTags(updatedTags);
    try {
      await projectService.updateTask(projectId, taskId, { tags: updatedTags });
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async () => {
    if (!commentInput.trim()) return;
    const newComment = { text: commentInput.trim(), author: "Current User", createdAt: new Date() };
    setComments((prev) => [...prev, newComment]);
    const commentText = commentInput.trim();
    setCommentInput("");
    try {
      await projectService.updateTask(projectId, taskId, { commentToAdd: { text: commentText, author: "Current User" } });
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveDescription = async () => {
    setIsEditingDescription(false);
    try {
      await projectService.updateTask(projectId, taskId, { description: descriptionInput });
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#7C3AED]" />
      </div>
    );
  }

  if (error || !taskData) {
    return (
      <div className="mx-auto max-w-4xl p-6">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-600">
          <p className="font-semibold">{error || "Task not found"}</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white shadow-sm"
          >
            ← Back to Project
          </button>
        </div>
      </div>
    );
  }

  const { task, sprint, milestone, project } = taskData;
  const assignee = task.assignee;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      {/* Back Link Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(`/projects/${projectId}`)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#7C3AED] hover:underline"
        >
          ← Projects &gt; {project?.projectName || "CPMS"} &gt; Planning
        </button>
        <button
          onClick={() => navigate(`/projects/${projectId}`)}
          className="text-gray-400 hover:text-gray-600 font-bold text-base"
        >
          ✕
        </button>
      </div>

      {/* Main Task Modal Container (Figma Screenshot 9) */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm space-y-6">
        {/* Header Title & Task ID */}
        <div className="space-y-1 border-b border-gray-100 pb-4">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span className="font-mono font-bold text-gray-500">{task.taskId || "PJT-1"}</span>
            <span>Created on: {task.createdAt ? new Date(task.createdAt).toLocaleDateString("en-GB", { day: '2-digit', month: 'long', year: 'numeric' }) : "20 January 2025"}</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">{task.title || "Create PRD Draft 1"}</h1>

          {/* Sub Navigation Tabs */}
          <div className="flex space-x-6 border-b border-gray-100 pt-4 text-xs font-semibold">
            {["overview", "subtasks", "dependencies", "tickets"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 capitalize border-b-2 transition ${activeTab === tab
                    ? "border-[#7C3AED] text-[#7C3AED]"
                    : "border-transparent text-gray-400 hover:text-gray-600"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* 2 Column Layout (Figma Screenshot 9) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Column (Details) */}
          <div className="lg:col-span-2 space-y-5 text-xs">
            {/* Status Field */}
            <div className="grid grid-cols-3 gap-2 items-center">
              <span className="font-semibold text-gray-500">Status</span>
              <div className="col-span-2">
                <select
                  value={status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  disabled={updating}
                  className="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-600 border border-amber-200 text-xs outline-none cursor-pointer"
                >
                  <option value="Approval pending">Approval pending</option>
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="In Review">In Review</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            {/* Priority Field */}
            <div className="grid grid-cols-3 gap-2 items-center">
              <span className="font-semibold text-gray-500">Priority</span>
              <div className="col-span-2">
                <select
                  value={priority}
                  onChange={(e) => handlePriorityChange(e.target.value)}
                  disabled={updating}
                  className="rounded-full bg-pink-50 px-3 py-1 font-semibold text-pink-600 border border-pink-200 text-xs outline-none cursor-pointer"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
            </div>

            {/* Tag Field */}
            <div className="grid grid-cols-3 gap-2 items-center">
              <span className="font-semibold text-gray-500">Tag</span>
              <div className="col-span-2 flex items-center gap-2 flex-wrap">
                {tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 rounded-md bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-600 border border-sky-200"
                  >
                    {t}
                    <button onClick={() => handleRemoveTag(t)} className="text-sky-400 hover:text-sky-700">✕</button>
                  </span>
                ))}

                {isAddingTag ? (
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      placeholder="New tag"
                      value={newTagInput}
                      onChange={(e) => setNewTagInput(e.target.value)}
                      className="rounded-md border border-gray-200 px-2 py-0.5 text-xs outline-none"
                    />
                    <button onClick={handleAddTag} className="text-xs font-bold text-[#7C3AED]">Add</button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsAddingTag(true)}
                    className="font-medium text-gray-400 hover:text-[#7C3AED]"
                  >
                    + Add tag
                  </button>
                )}
              </div>
            </div>

            {/* Start Date */}
            <div className="grid grid-cols-3 gap-2 items-center">
              <span className="font-semibold text-gray-500">Start date</span>
              <div className="col-span-2 flex items-center gap-2 text-gray-800 font-medium">
                <span>{task.startDate ? new Date(task.startDate).toLocaleDateString("en-GB", { day: '2-digit', month: 'short', year: 'numeric' }) : "25 May 2026"}</span>
                <span className="text-gray-400 cursor-pointer hover:text-gray-600">✎</span>
              </div>
            </div>

            {/* Due Date */}
            <div className="grid grid-cols-3 gap-2 items-center">
              <span className="font-semibold text-gray-500">Due date</span>
              <div className="col-span-2 flex items-center gap-2 text-gray-800 font-medium">
                <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString("en-GB", { day: '2-digit', month: 'short', year: 'numeric' }) : "25 May 2026"}</span>
                <span className="text-gray-400 cursor-pointer hover:text-gray-600">✎</span>
              </div>
            </div>

            {/* Description Paragraph */}
            <div className="pt-3 border-t border-gray-100 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-500">Description</span>
                <button
                  onClick={() => setIsEditingDescription(!isEditingDescription)}
                  className="text-gray-400 hover:text-gray-600 text-xs"
                >
                  ✎
                </button>
              </div>

              {isEditingDescription ? (
                <div className="space-y-2">
                  <textarea
                    rows="3"
                    value={descriptionInput}
                    onChange={(e) => setDescriptionInput(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#7C3AED]"
                  />
                  <button
                    onClick={handleSaveDescription}
                    className="rounded-lg bg-[#7C3AED] px-3 py-1 text-xs font-semibold text-white"
                  >
                    Save Description
                  </button>
                </div>
              ) : (
                <p className="text-gray-700 leading-relaxed">
                  {descriptionInput || task.description || "Prepare the first draft of the Product Requirements Document (PRD) based on the approved business requirements and discovery discussions. The document should outline the product vision, objectives, target users."}
                </p>
              )}
            </div>

            {/* Assigned to */}
            <div className="pt-3 border-t border-gray-100 grid grid-cols-3 gap-2 items-center">
              <span className="font-semibold text-gray-500">Assigned to</span>
              <div className="col-span-2 flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#7C3AED] text-white font-bold text-[10px] ring-2 ring-white">
                    {assignee?.fullName ? assignee.fullName[0] : "M"}
                  </div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-[10px] ring-2 ring-white">
                    V
                  </div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-600 text-white font-bold text-[10px] ring-2 ring-white">
                    A
                  </div>
                </div>
                <span className="text-gray-400 cursor-pointer hover:text-gray-600">✎</span>
              </div>
            </div>
          </div>

          {/* Right Column (Recent Activities & Discussion/Comments Widget) */}
          <div className="space-y-6">
            {/* Recent Activities */}
            <div className="rounded-2xl border border-gray-100 bg-slate-50/50 p-4 space-y-3">
              <h3 className="text-xs font-bold text-gray-900 border-b border-gray-200 pb-2">
                Recent Activities
              </h3>
              <div className="space-y-2 text-[11px]">

                {task.activities?.map((act, idx) => (
                  <div key={idx} className="flex items-center justify-between text-gray-600">
                    <span>{act.text}</span>
                    <span className="text-[10px] text-gray-400">{act.time || "Just now"}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Comments & Discussion */}
            <div className="rounded-2xl border border-gray-100 bg-slate-50/50 p-4 space-y-3 min-h-[220px] flex flex-col justify-between">
              <div className="space-y-3">
                <p className="text-[11px] text-gray-400 text-center px-4">
                  Add internal notes, updates, or discussion points to keep the team aligned on this lead.
                </p>

                {comments.map((c, idx) => (
                  <div key={idx} className="rounded-xl bg-white p-2.5 border border-gray-100 text-xs">
                    <p className="font-semibold text-gray-800">{c.author || "Team Member"}</p>
                    <p className="text-gray-600 mt-0.5">{c.text}</p>
                  </div>
                ))}
              </div>

              {/* Comment Input Box */}
              <div className="relative mt-4">
                <input
                  type="text"
                  placeholder="Write a comment..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
                  className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-3 pr-10 text-xs outline-none focus:border-[#7C3AED]"
                />
                <button
                  onClick={handleAddComment}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-[#7C3AED] p-1.5 text-white hover:bg-[#6D28D9] transition"
                >
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskOverview;
