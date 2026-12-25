const User = require("../../auth/model/user.model");

// Create Employee
const createEmployee = async (employeeData) => {
    return await User.create(employeeData);
};

// Get All Active Employees
const getAllEmployees = async () => {
    return await User.find({
        role: "employee",
        isActive: true,
    }).select("-password");
};

// Get Employee By ID
const getEmployeeById = async (id) => {
    return await User.findById(id).select("-password");
};

// Update Employee
const updateEmployee = async (id, employeeData) => {
    return await User.findByIdAndUpdate(
        id,
        employeeData,
        {
            new: true,
            runValidators: true,
        }
    ).select("-password");
};

// Soft Delete Employee
const deleteEmployee = async (id) => {
    return await User.findByIdAndUpdate(
        id,
        {
            isActive: false,
        },
        {
            new: true,
        }
    ).select("-password");
};

module.exports = {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee,
};