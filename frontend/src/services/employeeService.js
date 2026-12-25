import api from "../api/axios";


// Get All Employees


const getEmployees =
  async () => {
    const response =
      await api.get(
        "/employees"
      );

    return response.data;
  };


// Get Employee By ID


const getEmployeeById =
  async (employeeId) => {
    const response =
      await api.get(
        `/employees/${employeeId}`
      );

    return response.data;
  };


// Create Employee


const createEmployee =
  async (
    employeeData
  ) => {
    const response =
      await api.post(
        "/employees",
        employeeData
      );

    return response.data;
  };


// Update Employee


const updateEmployee =
  async (
    employeeId,
    employeeData
  ) => {
    const response =
      await api.put(
        `/employees/${employeeId}`,
        employeeData
      );

    return response.data;
  };

// Delete Employee


const deleteEmployee =
  async (employeeId) => {
    const response =
      await api.delete(
        `/employees/${employeeId}`
      );

    return response.data;
  };

  const employeeService = {
  getEmployees,

  getEmployeeById,

  createEmployee,

  updateEmployee,

  deleteEmployee,
};

export default employeeService;