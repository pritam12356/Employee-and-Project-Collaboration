import { useState } from "react";
import employeeService from "../services/employeeService";

function useEmployees() {
  const [employees, setEmployees] =
    useState([]);

  const [
    isLoadingEmployees,
    setIsLoadingEmployees,
  ] = useState(false);

  const [
    employeeError,
    setEmployeeError,
  ] = useState("");

  
  // Fetch Employees
 

  const fetchEmployees =
    async () => {
      try {
        setIsLoadingEmployees(
          true
        );

        setEmployeeError("");

        const response =
          await employeeService.getEmployees();

        if (
          response.success
        ) {
          setEmployees(
            response.data || []
          );
        }

        return response;
      } catch (error) {
        const message =
          error.response?.data
            ?.message ||
          "Failed to load employees";

        setEmployeeError(
          message
        );

        throw error;
      } finally {
        setIsLoadingEmployees(
          false
        );
      }
    };

 
  // Fetch Employee By Id
 

  const fetchEmployeeById =
    async (employeeId) => {
      return await employeeService.getEmployeeById(
        employeeId
      );
    };


  // Create Employee
  

  const createNewEmployee =
    async (
      employeeData
    ) => {
      try {
        const response =
          await employeeService.createEmployee(
            employeeData
          );

        if (
          response.success
        ) {
          setEmployees(
            (prev) => [
              response.data,
              ...prev,
            ]
          );
        }

        return response;
      } catch (error) {
        throw error;
      }
    };

 
  // Update Employee
  
    const updateExistingEmployee =
    async (
      employeeId,
      employeeData
    ) => {
      try {
        const response =
          await employeeService.updateEmployee(
            employeeId,
            employeeData
          );

        if (
          response.success
        ) {
          setEmployees(
            (prev) =>
              prev.map(
                (
                  employee
                ) =>
                  employee._id ===
                  employeeId
                    ? response.data
                    : employee
              )
          );
        }

        return response;
      } catch (error) {
        throw error;
      }
    };


  // Delete Employee
  

  const removeEmployee =
    async (employeeId) => {
      try {
        const response =
          await employeeService.deleteEmployee(
            employeeId
          );

        if (
          response.success
        ) {
          setEmployees(
            (prev) =>
              prev.filter(
                (
                  employee
                ) =>
                  employee._id !==
                  employeeId
              )
          );
        }

        return response;
      } catch (error) {
        throw error;
      }
    };

  return {
    employees,

    isLoadingEmployees,

    employeeError,

    fetchEmployees,

    fetchEmployeeById,

    createNewEmployee,

    updateExistingEmployee,

    removeEmployee,
  };
}

export default useEmployees;