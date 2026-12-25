import { useState } from "react";
import { FiCheckCircle } from "react-icons/fi";

import Modal from "../Modal/Modal";
import BasicDetails from "./BasicDetails";
import AssignTeam from "./AssignTeam";
import Milestone from "./Milestone";

const initialState = {
  projectName: "",
  clientName: "",
  industry: "",
  service: "",
  projectType: "",
  description: "",
  startDate: "",
  targetDate: "",
  pointOfContact: "",
  projectManager: "",
  assignedEmployees: [],
  milestones: [],
};

const stepFields = {
  1: [
    "projectName",
    "industry",
    "service",
    "projectType",
    "description",
    "startDate",
    "targetDate",
  ],
  2: ["pointOfContact", "projectManager", "assignedEmployees",],
};

const fieldLabels = {
  projectName: "Project name",
  industry: "Industry",
  service: "Service",
  projectType: "Project type",
  description: "Project description",
  startDate: "Start date",
  targetDate: "Target delivery date",
  pointOfContact: "Point of contact",
  projectManager: "Project manager",
  assignedEmployees: "Assigned employees",
};

function CreateProjectForm({
  closeModal,
  onCreateProject,
  isSubmitting = false,
}) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState("");
  const [successOpen, setSuccessOpen] = useState(false);
  const [createdProjectName, setCreatedProjectName] =
    useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setError("");

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const missingFields = (fields) =>
  fields.filter((field) => {
    const value = formData[field];

    if (Array.isArray(value)) {
      return value.length === 0;
    }

    return !String(value).trim();
  });

  const validateStep = () => {
    if (step === 1) {
      const missing = missingFields(stepFields[1]);

      if (missing.length > 0) {
        setError(
          `Please complete: ${missing
            .map((field) => fieldLabels[field])
            .join(", ")}.`
        );

        return false;
      }

      if (formData.targetDate < formData.startDate) {
        setError(
          "Target delivery date cannot be earlier than the start date."
        );

        return false;
      }
    }

    if (step === 2) {
      const missing = missingFields(stepFields[2]);

      if (missing.length > 0) {
        setError(
          `Please complete: ${missing
            .map((field) => fieldLabels[field])
            .join(", ")}.`
        );

        return false;
      }
    }

    if (step === 3) {
      const validMilestones = formData.milestones.filter(
        (milestone) =>
          milestone.name.trim() &&
          milestone.description.trim()
      );

      if (validMilestones.length === 0) {
        setError(
          "Please add at least one complete milestone."
        );

        return false;
      }

      if (
        validMilestones.length !==
        formData.milestones.length
      ) {
        setError(
          "Please complete or remove empty milestones."
        );

        return false;
      }
    }

    setError("");

    return true;
  };

  const getTrimmedFormData = () => ({
    ...formData,

    projectName: formData.projectName.trim(),

    industry: formData.industry.trim(),

    service: formData.service.trim(),

    projectType: formData.projectType.trim(),

    description: formData.description.trim(),

    pointOfContact: formData.pointOfContact.trim(),

    projectManager: formData.projectManager.trim(),

    milestones: formData.milestones.map(
      (milestone) => ({
        ...milestone,
        name: milestone.name.trim(),
        description: milestone.description.trim(),
      })
    ),
  });

  const handlePrimaryClick = async () => {
    if (isSubmitting) {
      return;
    }

    if (!validateStep()) {
      return;
    }

    if (step < 3) {
      setStep((prev) => prev + 1);

      return;
    }

    const projectData = getTrimmedFormData();

    try {
      if (onCreateProject) {
        const response = await onCreateProject(projectData);

        if (!response?.success) {
          return;
        }
      }

      setCreatedProjectName(
        projectData.projectName || "Project"
      );

      setFormData(initialState);
      setStep(1);
      setError("");
      setSuccessOpen(true);
    } catch (error) {
      console.error("Project Form Error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to create project"
      );
    }
  };

  const handleSecondaryClick = () => {
    if (isSubmitting) {
      return;
    }

    setError("");

    if (step === 1) {
      closeModal();

      return;
    }

    setStep((prev) => prev - 1);
  };

  const closeSuccessModal = () => {
    setSuccessOpen(false);

    closeModal();
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <BasicDetails
            formData={formData}
            handleChange={handleChange}
          />
        );

      case 2:
        return (
          <AssignTeam
            formData={formData}
            handleChange={handleChange}
          />
        );

      case 3:
        return (
          <Milestone
            formData={formData}
            setFormData={setFormData}
          />
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Modal
        title="Create Project"
        closeModal={
          isSubmitting ? () => {} : closeModal
        }
        currentStep={step}
        primaryButtonText={
          isSubmitting
            ? "Creating..."
            : step === 3
              ? "Create"
              : "Next"
        }
        secondaryButtonText={
          step === 1 ? "Cancel" : "Previous"
        }
        onPrimaryClick={handlePrimaryClick}
        onSecondaryClick={handleSecondaryClick}
      >
        {error && (
          <div
            className="mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-[13px] text-red-600"
            role="alert"
          >
            {error}
          </div>
        )}

        {renderStep()}
      </Modal>

{successOpen && (
  <Modal
    title="Project created successfully"
    closeModal={closeSuccessModal}
    currentStep={1}
    hideSteps
    primaryButtonText="View Project"
    secondaryButtonText="Done"
    onPrimaryClick={closeSuccessModal}
    onSecondaryClick={closeSuccessModal}
    headerIcon={
      <FiCheckCircle
        className="h-5 w-5 text-[#10B981]"
        aria-hidden="true"
      />
    }
  >
    <div className="space-y-5">

  <div className="rounded-3xl bg-[#F7F9FF] p-6 sm:p-8 text-center">
    <div
      className="
        mx-auto
        flex
        h-14
        w-14
        sm:h-16
        sm:w-16
        items-center
        justify-center
        rounded-full
        bg-[#ECFDF5]
        text-[#10B981]
      "
    >
      <FiCheckCircle
        className="h-8 w-8"
        aria-hidden="true"
      />
    </div>
  </div>

  <div className="space-y-2 text-center">
    <h3 className="text-lg sm:text-xl font-semibold text-[#111827]">
      Project created successfully
    </h3>

    <p className="mx-auto max-w-md text-sm leading-6 text-[#6B7280]">
      {createdProjectName} has been created and assigned to the selected
      Project Manager and POC. Team setup and sprint planning can begin
      once the project structure is finalized.
    </p>
  </div>

</div>
  </Modal>
)}
    </>
  );
}

export default CreateProjectForm;