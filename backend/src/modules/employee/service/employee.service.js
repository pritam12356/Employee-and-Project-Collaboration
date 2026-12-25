const bcrypt = require("bcrypt");

const { findUserByEmail } = require("../../auth/repository/auth.repository");

const {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee,
} = require("../repository/employee.repository");
// Create Employee Service
const createEmployeeService = async (employeeData) => {
    const {
        fullName,
        email,
        password,
        department,
        designation,
        phone,
        joiningDate,
    } = employeeData;

    // Check if employee already exists
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
        return {
            success: false,
            message: "Employee already exists with this email",
        };
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate Employee ID
    const employeeId = `EMP${Date.now()}`;

    // Create Employee Object
    const newEmployee = {
        fullName,
        email,
        password: hashedPassword,
        role: "employee",
        employeeId,
        department,
        designation,
        phone,
        joiningDate,
        isActive: true,
    };

    // Save Employee
    const employee = await createEmployee(newEmployee);

    // Remove password before sending response
    const employeeResponse = employee.toObject();
    delete employeeResponse.password;

    return {
        success: true,
        message: "Employee Created Successfully",
        data: employeeResponse,
    };
};

// Get All Employees Service
const getAllEmployeesService = async () => {

    const employees = await getAllEmployees();

    return {
        success: true,
        count: employees.length,
        data: employees,
    };
};

// Get Employee By ID Service
const getEmployeeByIdService = async (id) => {

    const employee = await getEmployeeById(id);

    if (!employee) {
        return {
            success: false,
            message: "Employee not found",
        };
    }

    return {
        success: true,
        data: employee,
    };
};
// Handles employee business logic

// Update Employee Service
const updateEmployeeService = async (id, employeeData) => {

    const employee = await updateEmployee(id, employeeData);

    if (!employee) {
        return {
            success: false,
            message: "Employee not found",
        };
    }

    return {
        success: true,
        message: "Employee Updated Successfully",
        data: employee,
    };
};

// Delete Employee Service
const deleteEmployeeService = async (id) => {

    const employee = await deleteEmployee(id);

    if (!employee) {
        return {
            success: false,
            message: "Employee not found",
        };
    }

    return {
        success: true,
        message: "Employee Deleted Successfully",
    };
};
// Soft deletes employee by setting isActive = false
// Returns success if employee exists

module.exports = {
    createEmployeeService,
    getAllEmployeesService,
    getEmployeeByIdService,
    updateEmployeeService,
    deleteEmployeeService,
};