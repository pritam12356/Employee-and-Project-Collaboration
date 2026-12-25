import { useEffect, useMemo, useState } from "react";

import CreateProjectForm from "../../components/Project/CreateProjectForm";
import Dashboardheader from "./Dashboardheader";
import ProjectCard from "../../components/ProjectCard";

import useProjects from "../../hooks/useProjects";

function Dashboard() {
  const {
    projects,
    fetchProjects,
    createNewProject,
  } = useProjects();

  const [activeTab, setActiveTab] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isLoadingProjects, setIsLoadingProjects] =
    useState(true);

  const [isCreatingProject, setIsCreatingProject] =
    useState(false);

  const [error, setError] = useState("");

  // Fetch Projects

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setIsLoadingProjects(true);
        setError("");

        await fetchProjects();
      } catch (error) {
        console.error("Fetch Projects Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load projects"
        );
      } finally {
        setIsLoadingProjects(false);
      }
    };

    loadProjects();
  }, []);

  // Filter Projects

  const filteredProjects = useMemo(() => {
    if (activeTab === "All") {
      return projects;
    }

    return projects.filter(
      (project) => project.status === activeTab
    );
  }, [projects, activeTab]);

  // Project Count

  const projectCounts = useMemo(
    () => ({
      all: projects.length,

      Active: projects.filter(
        (project) => project.status === "Active"
      ).length,

      "On Hold": projects.filter(
        (project) => project.status === "On Hold"
      ).length,

      Completed: projects.filter(
        (project) =>
          project.status === "Completed"
      ).length,
    }),
    [projects]
  );

  // Create Project

  const handleCreateProject = async (
    projectData
  ) => {
    if (isCreatingProject) {
      return;
    }

    try {
      setIsCreatingProject(true);
      setError("");

      const response =
        await createNewProject(projectData);

      return response;
    } catch (error) {
      console.error(
        "Create Project Error:",
        error
      );

      const message =
        error.response?.data?.message ||
        "Failed to create project";

      setError(message);

      throw error;
    } finally {
      setIsCreatingProject(false);
    }
  };
  return (
  <>
    <div className="mx-auto w-full max-w-[1512px] px-4 py-5 sm:px-6 lg:px-10">
      {/* Dashboard header */}
      <Dashboardheader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalProjects={projects.length}
        projectCounts={projectCounts}
        openModal={() => setIsModalOpen(true)}
      />

      <div className="mt-8">
        {/* Error message */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {/* Loading state */}
        {isLoadingProjects ? (
          <div className="flex min-h-[350px] items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#E5E7EB] border-t-[#5B3DF5]" />
              <p className="text-sm font-medium text-[#8E92BC]">
                Loading Projects...
              </p>
            </div>
          </div>
        ) : filteredProjects.length === 0 ? (
          /* Empty state */
          <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-[#ECECEC] bg-white px-6 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F4F1FF]">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 5V19"
                  stroke="#5B3DF5"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M5 12H19"
                  stroke="#5B3DF5"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-semibold text-[#202224]">
              No Projects Found
            </h2>

            <p className="mt-2 max-w-md text-sm text-[#8E92BC]">
              There are currently no projects available.
              Create your first project to get started.
            </p>
          </div>
        ) : (
          /* Project grid */
          <div
            className="
              grid
              grid-cols-1
              gap-[15px]
              md:grid-cols-2
              xl:grid-cols-3
            "
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
              />
            ))}
          </div>
        )}
      </div>
    </div>

    {/* Create project modal */}
    {isModalOpen && (
      <CreateProjectForm
        closeModal={() => {
          if (!isCreatingProject) {
            setIsModalOpen(false);
          }
        }}
        onCreateProject={handleCreateProject}
        isSubmitting={isCreatingProject}
      />
    )}
  </>
);
}

export default Dashboard;