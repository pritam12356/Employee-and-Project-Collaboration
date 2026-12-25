import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiEdit2 } from "react-icons/fi";
import projectService from "../../services/projectService";
import employeeService from "../../services/employeeService";
import ClientModal from "../../components/Client/ClientModal";
import AssignTeam from "../../components/Project/AssignTeam";
import PlanningModule from "../../components/Project/PlanningModule";
import { profile } from "../../assets";

function ProjectDetails() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [activeTab, setActiveTab] = useState("overview"); // "overview" | "team" | "planning"
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingTeam, setSavingTeam] = useState(false);

  // Form state for team assignment inside Team tab
  const [teamForm, setTeamForm] = useState({
    pointOfContact: "",
    projectManager: "",
    assignedEmployees: [],
  });

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const projRes = await projectService.getProjectById(projectId);
      if (projRes?.success && projRes.data) {
        setProject(projRes.data);
        setTeamForm({
          pointOfContact: projRes.data.pointOfContact?._id || projRes.data.pointOfContact || "",
          projectManager: projRes.data.projectManager?._id || projRes.data.projectManager || "",
          assignedEmployees: (projRes.data.assignedEmployees || []).map((e) => e._id || e),
        });
      }

      const empRes = await employeeService.getEmployees();
      if (empRes?.data) {
        setEmployees(empRes.data);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to load project details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [projectId]);

  const handleSaveTeamAssignment = async () => {
    setSavingTeam(true);
    try {
      const allAssigned = [
        ...new Set(
          [teamForm.projectManager, teamForm.pointOfContact, ...(teamForm.assignedEmployees || [])].filter(Boolean)
        ),
      ];

      const res = await projectService.assignTeam(projectId, allAssigned);
      if (res?.success) {
        setProject(res.data);
        alert("Team assigned successfully!");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save team assignment");
    } finally {
      setSavingTeam(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[450px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#7C3AED]" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="mx-auto max-w-4xl p-6">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-600">
          <p className="font-semibold">{error || "Project not found"}</p>
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-4 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const client = project.client;
  const clientName = project.clientName || client?.name || client?.companyName || "No Client Assigned";
  const hasClient = Boolean(client || (clientName && clientName !== "No Client Assigned"));

  return (
    <div className="mx-auto max-w-[1400px] px-2 py-4 sm:px-4 lg:px-6 space-y-6">
      {/* Top Breadcrumb */}
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-400 font-medium mb-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-1.5 text-gray-400 hover:text-gray-700 transition-colors"
          >
            <FiArrowLeft className="w-4 h-4 text-gray-600" />
            <span>Projects</span>
          </button>
          <span className="text-gray-300 font-light">&gt;</span>
          <span className={`font-medium ${activeTab === "overview" ? "text-gray-600" : "text-gray-400"}`}>
            {project.projectName || "CPMS"}
          </span>
          {activeTab !== "overview" && (
            <>
              <span className="text-gray-300 font-light">&gt;</span>
              <span className="text-gray-600 font-medium capitalize">{activeTab}</span>
            </>
          )}
        </div>

        {/* Project Title & Stage Badge */}
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            {project.projectName || "CPMS"}
          </h1>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#EEF2FF] text-[#4F46E5]">
            {project.stage || "Execution"}
          </span>
        </div>

        {/* Subtitle */}
        <p className="text-xs text-gray-400 font-normal mt-1.5">
          created {project.createdAt ? new Date(project.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "Apr 11"} from lead #{project.leadId || "L-20"}
        </p>
      </div>

      {/* Tab Navigation Bar */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 overflow-x-auto scrollbar-none" aria-label="Tabs">
          {[
            { key: "overview", label: "Overview" },
            { key: "team", label: "Team" },
            { key: "documents", label: "Documents" },
            { key: "planning", label: "Planning" },
            { key: "channels", label: "Channels" },
            { key: "mail", label: "Mail" },
            { key: "tickets", label: "Tickets" },
            { key: "payment", label: "Payment" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-3 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap border-b-2 ${activeTab === tab.key
                ? "border-[#7C3AED] text-[#7C3AED]"
                : "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content: Overview */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Top Metric Cards (5 Cards Row) */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-xs flex flex-col justify-between min-h-[108px]">
              <span className="text-xs font-medium text-gray-400">Progress</span>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                  {project.progress || 40}%
                </div>
                <div className="mt-2.5 h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full bg-[#7C3AED] transition-all rounded-full"
                    style={{ width: `${project.progress || 40}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-xs flex flex-col justify-between min-h-[108px]">
              <span className="text-xs font-medium text-gray-400">Milestones</span>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                  {project.milestones?.length || 4}
                </div>
                <span className="text-xs text-gray-400 block mt-0.5">
                  {project.milestones?.filter((m) => m.isCompleted)?.length || 1} completed
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-xs flex flex-col justify-between min-h-[108px]">
              <span className="text-xs font-medium text-gray-400">Contract Value</span>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                  {project.contractValue || `$189`}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-xs flex flex-col justify-between min-h-[108px]">
              <span className="text-xs font-medium text-gray-400">Team</span>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                  {project.assignedEmployees?.length || 13}
                </div>
                <span className="text-xs text-gray-400 block mt-0.5">Employees</span>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-xs flex flex-col justify-between min-h-[108px]">
              <span className="text-xs font-medium text-gray-400">Open tickets</span>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                  {project.openTickets ?? 4}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid: Brief (Left) & Recent Activities / Milestones (Right) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Brief Section (Left 2 Columns) */}
            <div className="lg:col-span-2">
              <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-xs space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-gray-900">Brief</h3>
                  <button className="text-gray-400 hover:text-gray-600 transition">
                    <FiEdit2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-3 gap-4 items-baseline">
                    <span className="font-medium text-gray-400">Industry</span>
                    <span className="col-span-2 font-semibold text-gray-900">
                      {project.industry || "Technology"}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 items-baseline">
                    <span className="font-medium text-gray-400">Service</span>
                    <span className="col-span-2 font-semibold text-gray-900">
                      {project.service || "Development"}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 items-baseline">
                    <span className="font-medium text-gray-400">Type</span>
                    <span className="col-span-2 font-semibold text-gray-900">
                      {project.projectType || "AI Product"}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 items-baseline">
                    <span className="font-medium text-gray-400">Description</span>
                    <span className="col-span-2 font-medium text-gray-800 leading-relaxed">
                      {project.description ||
                        "This ia an AI-powered internal operations platform for mid-sized logistics companies. The platform should automate task allocation, reporting, document processing, and communication between field teams and management. We also want AI-generated analytics and predictive insights."}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 items-baseline">
                    <span className="font-medium text-gray-400">Start</span>
                    <span className="col-span-2 font-semibold text-gray-900">
                      {project.startDate
                        ? new Date(project.startDate).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                        : "20 Apr 2025"}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 items-baseline">
                    <span className="font-medium text-gray-400">Target Delivery</span>
                    <span className="col-span-2 font-semibold text-gray-900">
                      {project.targetDate
                        ? new Date(project.targetDate).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                        : "20 Dec 2025"}
                    </span>
                  </div>
                </div>

                {/* Team Section inside Brief */}
                <div className="pt-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-gray-900">Team</h4>
                    {!hasClient && (
                      <button
                        onClick={() => setIsClientModalOpen(true)}
                        className="rounded-lg border border-gray-300 px-3.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
                      >
                        Assign client
                      </button>
                    )}
                  </div>

                  <div className="space-y-3.5 text-xs sm:text-sm">
                    <div className="grid grid-cols-3 gap-4 items-center">
                      <span className="font-medium text-gray-400">POC</span>
                      <div className="col-span-2 flex items-center gap-2.5">
                        <img
                          src={profile}
                          alt="POC"
                          className="h-6 w-6 rounded-full object-cover"
                        />
                        <span className="font-semibold text-gray-900">
                          {project.pointOfContact?.fullName || "Anurag Sharma"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 items-center">
                      <span className="font-medium text-gray-400">Project Manager</span>
                      <div className="col-span-2 flex items-center gap-2.5">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-white font-bold text-[10px]">
                          {project.projectManager?.fullName ? project.projectManager.fullName[0] : "V"}
                        </div>
                        <span className="font-semibold text-gray-900">
                          {project.projectManager?.fullName || "Venii Jones"}
                        </span>
                      </div>
                    </div>

                    {hasClient && (
                      <div className="grid grid-cols-3 gap-4 items-center pt-1 border-t border-dashed border-gray-100">
                        <span className="font-medium text-gray-400">Client</span>
                        <div className="col-span-2 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={profile}
                              alt="Client"
                              className="h-6 w-6 rounded-full object-cover"
                            />
                            <span className="font-semibold text-gray-900">
                              {clientName !== "No Client Assigned" ? clientName : "Client name"}
                            </span>
                          </div>
                          <button
                            onClick={() => setIsClientModalOpen(true)}
                            className="text-xs font-semibold text-[#7C3AED] hover:underline"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Recent Activities & Milestones */}
            <div className="space-y-6">
              {/* Recent Activities */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs space-y-4">
                <h3 className="text-base font-bold text-gray-900">Recent Activities</h3>
                <div className="space-y-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">Lead Assigned to Anurag Sharma</span>
                    <span className="text-[11px] text-gray-400">9:41 AM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">Anurag Sharma edited budget to $4000</span>
                    <span className="text-[11px] text-gray-400">10:41 AM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">Anurag Sharma started screening the lead</span>
                    <span className="text-[11px] text-gray-400">1 day ago</span>
                  </div>
                </div>
              </div>

              {/* Milestones */}
              <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-gray-900">Milestones</h3>
                  <button className="text-gray-400 hover:text-gray-600 transition">
                    <FiEdit2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-3.5 text-xs">
                  {project.milestones?.length > 0 ? (
                    project.milestones.map((m, idx) => (
                      <div key={m._id || m.milestoneId || idx} className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">{m.name}</p>
                          <p className="text-[11px] text-gray-400">Milestone {idx + 1}</p>
                        </div>
                        {m.isCompleted ? (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
                            Done
                          </span>
                        ) : idx === 1 ? (
                          <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-600">
                            In Progress
                          </span>
                        ) : null}
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">Discovery and Audit</p>
                          <p className="text-[11px] text-gray-400">Milestone 1</p>
                        </div>
                        <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
                          Done
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-900">Design Phase</p>
                          <p className="text-[11px] text-gray-400">Milestone 2</p>
                        </div>
                        <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-600">
                          In Progress
                        </span>
                      </div>
                      <div className="space-y-0.5 text-gray-400">
                        <p className="font-semibold text-gray-900">Development</p>
                        <p className="text-[11px] text-gray-400">Milestone 3</p>
                      </div>
                      <div className="space-y-0.5 text-gray-400">
                        <p className="font-semibold text-gray-900">Testing</p>
                        <p className="text-[11px] text-gray-400">Milestone 4</p>
                      </div>
                      <div className="space-y-0.5 text-gray-400">
                        <p className="font-semibold text-gray-900">Launch</p>
                        <p className="text-[11px] text-gray-400">Milestone 5</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: Team */}
      {activeTab === "team" && (
        <div className="space-y-6">
          {/* Point of Contact Card */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-3">
              Point of Contact (POC)
            </h3>
            <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-slate-50/50 p-4">
              <div className="flex items-center gap-3">
                <img src={profile} alt="POC Avatar" className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    {project.pointOfContact?.fullName || "Anurag Sharma"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {project.pointOfContact?.designation || "Sr. Sales Executive"}
                  </p>
                </div>
              </div>
              <div className="text-right text-xs text-gray-400">
                <p className="font-mono">EMP 0093</p>
                <p>{project.pointOfContact?.email || "anurag.sharma@company.com"}</p>
              </div>
            </div>
          </div>

          {/* Project Leadership Section */}
          {!project.projectManager ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-12 shadow-xs text-center space-y-4">
              <h3 className="text-base font-bold text-gray-900">Project leadership required</h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                This project does not currently have a Project Manager. Assign a project owner to establish accountability and continue with team setup.
              </p>
              <button
                onClick={() => {
                  const pmCandidate = employees[0]?._id;
                  if (pmCandidate) {
                    setTeamForm((prev) => ({ ...prev, projectManager: pmCandidate }));
                  }
                  setActiveTab("team_edit");
                }}
                className="inline-flex items-center justify-center rounded-xl bg-[#7C3AED] px-6 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#6D28D9] transition"
              >
                Assign Project Manager
              </button>
            </div>
          ) : (
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <h3 className="text-sm font-bold text-gray-900">Project Manager</h3>
                <button
                  onClick={() => setActiveTab("team_edit")}
                  className="text-xs font-semibold text-[#7C3AED] hover:underline"
                >
                  Edit Leadership
                </button>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-purple-50/40 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-sm font-bold text-white">
                  {project.projectManager.fullName ? project.projectManager.fullName[0] : "P"}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{project.projectManager.fullName}</p>
                  <p className="text-xs text-gray-500">{project.projectManager.email}</p>
                </div>
              </div>
            </div>
          )}

          {/* Assigned Team Members Grid */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-sm font-bold text-gray-900">Assigned Team Members</h3>
              <button
                onClick={() => setActiveTab("team_edit")}
                className="text-xs font-semibold text-[#7C3AED] hover:underline"
              >
                Manage Team
              </button>
            </div>
            {project.assignedEmployees?.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {project.assignedEmployees.map((emp) => (
                  <div key={emp._id || emp} className="flex items-center gap-3 rounded-xl border border-gray-100 p-3 bg-gray-50/50">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7C3AED] text-xs font-bold text-white">
                      {emp.fullName ? emp.fullName[0].toUpperCase() : "E"}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">{emp.fullName || "Team Member"}</p>
                      <p className="text-[11px] text-gray-500">{emp.designation || emp.email || "Developer"}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400">No additional team members assigned yet.</p>
            )}
          </div>
        </div>
      )}

      {/* Tab Content: Team Edit Mode */}
      {activeTab === "team_edit" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Assign Project Leadership & Team</h2>
              <p className="text-xs text-gray-500 mt-1">Select Project Manager, POC, and team members.</p>
            </div>
            <button
              onClick={() => setActiveTab("team")}
              className="text-xs font-semibold text-gray-500 hover:underline"
            >
              Cancel
            </button>
          </div>

          <AssignTeam
            formData={teamForm}
            handleChange={(e) => {
              const { name, value } = e.target;
              setTeamForm((prev) => ({ ...prev, [name]: value }));
            }}
          />

          <div className="flex justify-end gap-3 border-t pt-4">
            <button
              onClick={() => setActiveTab("team")}
              className="rounded-xl px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              onClick={async () => {
                await handleSaveTeamAssignment();
                setActiveTab("team");
              }}
              disabled={savingTeam}
              className="rounded-xl bg-[#7C3AED] px-6 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#6D28D9] transition"
            >
              {savingTeam ? "Saving Team..." : "Save Team Assignment"}
            </button>
          </div>
        </div>
      )}

      {/* Tab Content: Planning */}
      {activeTab === "planning" && (
        <PlanningModule
          project={project}
          employees={employees}
          onProjectUpdated={(updated) => setProject(updated)}
        />
      )}

      {/* Placeholder tabs */}
      {["documents", "channels", "mail", "tickets", "payment"].includes(activeTab) && (
        <div className="rounded-2xl border border-gray-200 bg-white p-12 shadow-xs text-center">
          <h3 className="text-base font-bold text-gray-900 capitalize">{activeTab} Module</h3>
          <p className="text-xs text-gray-500 mt-1">This module section is part of the extended project workspace.</p>
        </div>
      )}

      {/* Client Modal */}
      {isClientModalOpen && (
        <ClientModal
          projectId={project._id}
          currentClient={project.client}
          currentClientName={project.clientName}
          onClose={() => setIsClientModalOpen(false)}
          onClientUpdated={(updated) => setProject(updated)}
        />
      )}
    </div>
  );
}

export default ProjectDetails;

