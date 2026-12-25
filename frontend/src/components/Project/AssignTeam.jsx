import { useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";

import useEmployees from "../../hooks/useEmployees";

function AssignTeam({ formData, handleChange }) {
  const {
    employees,
    isLoadingEmployees,
    employeeError,
    fetchEmployees,
  } = useEmployees();

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        await fetchEmployees();
      } catch (error) {
        console.error("Load Employees Error:", error);
      }
    };

    loadEmployees();
  }, []);

  const inputClass =
    "w-full h-11 sm:h-12 rounded-xl border border-[#E5E7EB] bg-white px-4 text-[13px] text-[#374151] placeholder:text-[#9CA3AF] outline-none transition-all duration-200 focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/10";

  const selectClass = `${inputClass} appearance-none cursor-pointer pr-10`;

  const labelClass =
    "mb-2 block text-[13px] font-medium text-[#374151]";

  return (
    <div className="space-y-5">

      {employeeError && (
        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
          {employeeError}
        </div>
      )}

      {/* Point of Contact */}
      <div>
        <label
          htmlFor="pointOfContact"
          className={labelClass}
        >
          Point of Contact
        </label>

        <div className="relative">
          <select
            id="pointOfContact"
            name="pointOfContact"
            value={formData.pointOfContact}
            onChange={handleChange}
            disabled={isLoadingEmployees}
            className={`${selectClass} disabled:bg-gray-50 disabled:opacity-60`}
          >
            <option value="">
              {isLoadingEmployees
                ? "Loading employees..."
                : "Select Point of Contact"}
            </option>

            {employees.map((employee) => (
              <option
                key={employee._id}
                value={employee._id}
              >
                {employee.fullName}
              </option>
            ))}
          </select>

          <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Project Manager */}
      <div>
        <label
          htmlFor="projectManager"
          className={labelClass}
        >
          Project Manager
        </label>

        <div className="relative">
          <select
            id="projectManager"
            name="projectManager"
            value={formData.projectManager}
            onChange={handleChange}
            disabled={isLoadingEmployees}
            className={`${selectClass} disabled:bg-gray-50 disabled:opacity-60`}
          >
            <option value="">
              {isLoadingEmployees
                ? "Loading employees..."
                : "Select Project Manager"}
            </option>

            {employees.map((employee) => (
              <option
                key={employee._id}
                value={employee._id}
              >
                {employee.fullName}
              </option>
            ))}
          </select>

          <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Assign Employees */}

      <div>
        <label className={labelClass}>
          Assign Employees
        </label>

        <div
          className="
            max-h-56
            overflow-y-auto
            rounded-xl
            border
            border-[#E5E7EB]
            bg-[#FAFAFA]
            p-3
            space-y-2
          "
        >
          {employees.map((employee) => (
            <label
              key={employee._id}
              className="
                flex
                items-center
                gap-3
                rounded-lg
                bg-white
                border
                border-transparent
                px-3
                py-3
                cursor-pointer
                transition
                hover:border-[#7C3AED]
                hover:bg-[#F8F5FF]
              "
            >
              <input
                type="checkbox"
                className="h-4 w-4 accent-[#7C3AED]"
                checked={formData.assignedEmployees.includes(
                  employee._id
                )}
                onChange={(e) => {
                  const checked = e.target.checked;

                  if (checked) {
                    handleChange({
                      target: {
                        name: "assignedEmployees",
                        value: [
                          ...formData.assignedEmployees,
                          employee._id,
                        ],
                      },
                    });
                  } else {
                    handleChange({
                      target: {
                        name: "assignedEmployees",
                        value:
                          formData.assignedEmployees.filter(
                            (id) => id !== employee._id
                          ),
                      },
                    });
                  }
                }}
              />

              <span className="text-sm text-[#374151]">
                {employee.fullName}
              </span>
            </label>
          ))}
        </div>
      </div>

      {!isLoadingEmployees &&
        !employeeError &&
        employees.length === 0 && (
          <p className="text-sm text-amber-600">
            No employees are available.
            Create an employee before assigning a project.
          </p>
        )}
    </div>
  );
}

export default AssignTeam;