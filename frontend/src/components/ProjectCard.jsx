import { useNavigate } from "react-router-dom";

function ProjectCard({ project }) {
  const navigate = useNavigate();

  const getStageStyle = (stage) => {
    switch (stage?.toLowerCase()) {
      case "planning":
        return "bg-[#F3E8FF] text-[#7C3AED]";
      case "development":
      case "execution":
        return "bg-[#E0F2FE] text-[#2563EB]";
      case "completed":
        return "bg-[#DCFCE7] text-[#16A34A]";
      case "on hold":
        return "bg-[#FEE2E2] text-[#DC2626]";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const clientDisplayName = project.client?.name || project.clientName || project.companyName || "No Client Assigned";

  return (
    <div
      onClick={() => navigate(`/projects/${project._id}`)}
      className="
      w-full
      max-w-[436px]
      min-h-[190px]
      rounded-xl
      border
      border-[#E5E7EB]
      bg-white
      px-[19px]
      py-[15px]
      flex
      flex-col
      justify-between
      hover:shadow-lg
      hover:border-[#7C3AED]/40
      cursor-pointer
      transition-all
      duration-300
      "
    >
      {/* Header */}
      <div>
        <div className="flex justify-between items-start">
          <h3 className="text-[17px] font-semibold text-[#1F2937] leading-tight">
            {project.projectName}
          </h3>

          <span className="text-[12px] font-mono text-[#9CA3AF]">
            {project.projectId}
          </span>
        </div>

        <p className="mt-[6px] text-[13px] text-[#6B7280]">
          Client: <span className="font-medium text-gray-800">{clientDisplayName}</span>
        </p>
      </div>

      {/* Stage */}
      <div className="flex items-center gap-3">
        <span className="text-[13px] text-[#667085]">
          Stage
        </span>

        <span
          className={`px-3 py-0.5 rounded-full text-[12px] font-medium ${getStageStyle(
            project.stage
          )}`}
        >
          {project.stage || "Planning"}
        </span>
      </div>

      {/* Progress */}
      <div>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-[6px] rounded-full bg-[#ECEFF3] overflow-hidden">
            <div
              className="h-full bg-[#7C3AED] rounded-full transition-all duration-500"
              style={{
                width: `${project.progress || 0}%`,
              }}
            />
          </div>

          <span className="text-[13px] font-medium text-[#374151] min-w-[38px] text-right">
            {project.progress || 0}%
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-2 border-t border-gray-50">
        <p className="text-[12px] text-[#6B7280]">
          {project.service ? `${project.service} • ${project.projectType || ""}` : "Project Details"}
        </p>

        <div className="flex items-center">
          {(project.assignedEmployees || []).slice(0, 3).map((emp, i) => (
            <div
              key={emp._id || i}
              className="w-6 h-6 rounded-full bg-[#7C3AED] border border-white -ml-2 text-[10px] text-white flex items-center justify-center font-bold"
            >
              {emp.fullName ? emp.fullName[0] : "E"}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;