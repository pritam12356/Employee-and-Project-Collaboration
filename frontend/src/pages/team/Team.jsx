import { useEffect, useMemo, useState } from "react";

import TeamHeader from "./TeamHeader";
import EmployeeCard from "../../components/Employee/EmployeeCard";
import CreateEmployeeForm from "../../components/Employee/CreateEmployeeForm";

import useEmployees from "../../hooks/useEmployees";

const EMPLOYEES_PER_PAGE = 6;

function Team() {
  const {
    employees,
    fetchEmployees,
    createNewEmployee,
    updateExistingEmployee,
    removeEmployee,
  } = useEmployees();

  const [isLoadingEmployees, setIsLoadingEmployees] =
    useState(true);

  const [isCreatingEmployee, setIsCreatingEmployee] =
    useState(false);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] =
    useState(1);

  const [selectedEmployee, setSelectedEmployee] =
    useState(null);

  const [isEditMode, setIsEditMode] =
    useState(false);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      setIsLoadingEmployees(true);
      setError("");

      await fetchEmployees();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load employees."
      );
    } finally {
      setIsLoadingEmployees(false);
    }
  };

 
  // CREATE
 

  const handleCreateEmployee = async (
    employeeData
  ) => {
    try {
      setIsCreatingEmployee(true);

      const response =
        await createNewEmployee(
          employeeData
        );

      await loadEmployees();

      setCurrentPage(1);

      return response;
    } finally {
      setIsCreatingEmployee(false);
    }
  };

  
  // UPDATE
  

  const handleUpdateEmployee = async (
    employeeData
  ) => {
    try {
      setIsCreatingEmployee(true);

      const response =
        await updateExistingEmployee(
          selectedEmployee._id,
          employeeData
        );

      await loadEmployees();

      setSelectedEmployee(null);

      setIsEditMode(false);

      return response;
    } finally {
      setIsCreatingEmployee(false);
    }
  };

  
  // DELETE
  
  const handleDeleteEmployee = async (
    employeeId
  ) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this employee?"
      );

    if (!confirmDelete) return;

    try {
      await removeEmployee(employeeId);

      await loadEmployees();

      const total =
        employees.length - 1;
              const pages = Math.ceil(
        total / EMPLOYEES_PER_PAGE
      );

      if (
        currentPage > pages &&
        pages > 0
      ) {
        setCurrentPage(pages);
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Delete failed"
      );
    }
  };

 
  // EDIT


  const handleEditEmployee = (
    employee
  ) => {
    setSelectedEmployee(employee);

    setIsEditMode(true);

    setIsModalOpen(true);
  };

  // PAGINATION

  const totalPages = Math.ceil(
    employees.length /
      EMPLOYEES_PER_PAGE
  );

  const currentEmployees =
    useMemo(() => {
      const start =
        (currentPage - 1) *
        EMPLOYEES_PER_PAGE;

      return employees.slice(
        start,
        start +
          EMPLOYEES_PER_PAGE
      );
    }, [employees, currentPage]);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(
        (prev) => prev + 1
      );
    }
  };

  const previousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(
        (prev) => prev - 1
      );
    }
  };

  return (
    <>
      <TeamHeader
        totalEmployees={
          employees.length
        }
        openModal={() => {
          setSelectedEmployee(null);
          setIsEditMode(false);
          setIsModalOpen(true);
        }}
      />

      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-600">
          {error}
        </div>
      )}

      {isLoadingEmployees ? (
        <div className="flex h-64 items-center justify-center">
          <p className="text-lg text-gray-500">
            Loading Employees...
          </p>
        </div>
      ) : employees.length === 0 ? (
        <div className="mt-10 rounded-2xl bg-white p-10 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800">
            No Employees Found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Click on Create
            Employee to add your
            first employee.
          </p>
        </div>
      ) : (
        <>          {/* Employee Cards */}

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {currentEmployees.map(
              (employee) => (
                <EmployeeCard
                  key={employee._id}
                  employee={employee}
                  onDelete={
                    handleDeleteEmployee
                  }
                  onEdit={
                    handleEditEmployee
                  }
                />
              )
            )}
          </div>

          {/* Pagination */}

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">

              <button
                onClick={
                  previousPage
                }
                disabled={
                  currentPage === 1
                }
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              {Array.from(
                {
                  length:
                    totalPages,
                },
                (_, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      setCurrentPage(
                        index + 1
                      )
                    }
                    className={`h-10 w-10 rounded-lg text-sm font-semibold transition ${
                      currentPage ===
                      index + 1
                        ? "bg-violet-600 text-white"
                        : "border border-gray-300 hover:bg-gray-100"
                    }`}
                  >
                    {index + 1}
                  </button>
                )
              )}

              <button
                onClick={nextPage}
                disabled={
                  currentPage ===
                  totalPages
                }
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>

            </div>
          )}
        </>
      )}

      {isModalOpen && (
        <CreateEmployeeForm
          closeModal={() => {
            if (
              !isCreatingEmployee
            ) {
              setIsModalOpen(false);
              setSelectedEmployee(
                null
              );
              setIsEditMode(false);
            }
          }}
          employee={
            selectedEmployee
          }
          isEdit={isEditMode}
          onCreateEmployee={
            handleCreateEmployee
          }
          onUpdateEmployee={
            handleUpdateEmployee
          }
          isSubmitting={
            isCreatingEmployee
          }
        />
      )}
    </>
  );
}

export default Team;